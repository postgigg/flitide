import { NextResponse } from "next/server";
import { createServiceClient, getSupabase } from "@/lib/supabase";
import { generateToken, intervalToMonths, addMonths } from "@/lib/utils";

export async function POST(request: Request) {
  try {
    const { customers } = await request.json();

    if (!customers || !Array.isArray(customers) || customers.length === 0) {
      return NextResponse.json(
        { error: "A non-empty customers array is required." },
        { status: 400 }
      );
    }

    // Get the current user from auth token
    const cookieHeader = request.headers.get("cookie") || "";
    const sessionMatch = cookieHeader.match(/session=([^;]+)/);
    const token = sessionMatch?.[1];

    if (!token) {
      return NextResponse.json(
        { error: "Not authenticated." },
        { status: 401 }
      );
    }

    const { data: { user }, error: authError } = await getSupabase().auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json(
        { error: "Invalid session." },
        { status: 401 }
      );
    }

    const brandId = user.id;
    const serviceClient = createServiceClient();

    // Fetch brand intervals
    const { data: brand } = await serviceClient
      .from("brands")
      .select("intervals")
      .eq("id", brandId)
      .single();

    const intervals: string[] = brand?.intervals || ["3mo", "6mo"];

    // Resolve product IDs from product names
    const productCache: Record<string, string> = {};

    const customerRecords = [];

    for (const row of customers) {
      const { name, email, phone, product, purchase_date } = row;

      if (!name || !email) continue;

      // Resolve product_id
      let productId = productCache[product];

      if (!productId && product) {
        // Look up existing product
        const { data: existingProduct } = await serviceClient
          .from("products")
          .select("id")
          .eq("brand_id", brandId)
          .eq("name", product)
          .single();

        if (existingProduct) {
          productId = existingProduct.id;
        } else {
          // Create the product
          const { data: newProduct } = await serviceClient
            .from("products")
            .insert({ brand_id: brandId, name: product })
            .select("id")
            .single();

          if (newProduct) {
            productId = newProduct.id;
          }
        }

        if (productId) {
          productCache[product] = productId;
        }
      }

      if (!productId) {
        // Try to get the first product for this brand as fallback
        const { data: fallbackProduct } = await serviceClient
          .from("products")
          .select("id")
          .eq("brand_id", brandId)
          .limit(1)
          .single();

        if (fallbackProduct) {
          productId = fallbackProduct.id;
        }
      }

      if (!productId) continue;

      customerRecords.push({
        brand_id: brandId,
        product_id: productId,
        name,
        email,
        phone: phone || null,
        purchase_date: purchase_date || new Date().toISOString().split("T")[0],
        status: "active",
      });
    }

    if (customerRecords.length === 0) {
      return NextResponse.json(
        { error: "No valid customer records." },
        { status: 400 }
      );
    }

    // Insert customers
    const { data: insertedCustomers, error: insertError } = await serviceClient
      .from("customers")
      .insert(customerRecords)
      .select();

    if (insertError || !insertedCustomers) {
      return NextResponse.json(
        { error: "Failed to create customers." },
        { status: 500 }
      );
    }

    // Create followup records
    const followupRecords = [];

    for (const customer of insertedCustomers) {
      const purchaseDate = new Date(customer.purchase_date);

      for (const interval of intervals) {
        const months = intervalToMonths(interval);
        const scheduledFor = addMonths(purchaseDate, months);

        followupRecords.push({
          brand_id: brandId,
          customer_id: customer.id,
          product_id: customer.product_id,
          interval,
          token: generateToken(),
          status: "scheduled",
          scheduled_for: scheduledFor.toISOString(),
        });
      }
    }

    if (followupRecords.length > 0) {
      const { error: followupError } = await serviceClient
        .from("followups")
        .insert(followupRecords);

      if (followupError) {
        console.error("Failed to create followups:", followupError);
      }
    }

    return NextResponse.json(
      {
        imported: insertedCustomers.length,
        followups_created: followupRecords.length,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Onboarding customers error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
