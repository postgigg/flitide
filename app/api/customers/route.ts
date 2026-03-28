import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { generateToken, intervalToMonths, addMonths } from "@/lib/utils";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const brandId = searchParams.get("brand_id");
    const status = searchParams.get("status");
    const search = searchParams.get("search");

    if (!brandId) {
      return NextResponse.json(
        { error: "brand_id is required." },
        { status: 400 }
      );
    }

    const supabase = createServiceClient();

    let query = supabase
      .from("customers")
      .select("*, products(name)")
      .eq("brand_id", brandId)
      .order("created_at", { ascending: false });

    if (status && status !== "all") {
      query = query.eq("status", status);
    }

    if (search) {
      query = query.or(
        `name.ilike.%${search}%,email.ilike.%${search}%`
      );
    }

    const { data: customers, error } = await query;

    if (error) {
      return NextResponse.json(
        { error: "Failed to fetch customers." },
        { status: 500 }
      );
    }

    return NextResponse.json(customers);
  } catch (error) {
    console.error("Get customers error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { brand_id, product_id, name, email, phone, purchase_date } = body;

    if (!brand_id || !product_id || !name || !email || !purchase_date) {
      return NextResponse.json(
        { error: "brand_id, product_id, name, email, and purchase_date are required." },
        { status: 400 }
      );
    }

    const supabase = createServiceClient();

    // Create customer
    const { data: customer, error: customerError } = await supabase
      .from("customers")
      .insert({
        brand_id,
        product_id,
        name,
        email,
        phone: phone || null,
        purchase_date,
        status: "active",
      })
      .select()
      .single();

    if (customerError) {
      return NextResponse.json(
        { error: "Failed to create customer." },
        { status: 500 }
      );
    }

    // Fetch brand intervals to schedule followups
    const { data: brand } = await supabase
      .from("brands")
      .select("intervals")
      .eq("id", brand_id)
      .single();

    const intervals: string[] = brand?.intervals || ["3mo", "6mo"];
    const purchaseDate = new Date(purchase_date);

    // Create followup records for each interval
    const followups = intervals.map((interval) => {
      const months = intervalToMonths(interval);
      const scheduledFor = addMonths(purchaseDate, months);
      return {
        brand_id,
        customer_id: customer.id,
        product_id,
        interval,
        token: generateToken(),
        status: "scheduled",
        scheduled_for: scheduledFor.toISOString(),
      };
    });

    const { error: followupError } = await supabase
      .from("followups")
      .insert(followups);

    if (followupError) {
      console.error("Failed to create followups:", followupError);
    }

    return NextResponse.json(customer, { status: 201 });
  } catch (error) {
    console.error("Create customer error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
