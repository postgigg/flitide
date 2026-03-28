import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const brandId = searchParams.get("brand_id");
    const status = searchParams.get("status");

    if (!brandId) {
      return NextResponse.json(
        { error: "brand_id is required." },
        { status: 400 }
      );
    }

    const supabase = createServiceClient();

    let query = supabase
      .from("followups")
      .select("*, customers(name, email), products(name)")
      .eq("brand_id", brandId)
      .order("scheduled_for", { ascending: true });

    if (status && status !== "all") {
      query = query.eq("status", status);
    }

    const { data: followups, error } = await query;

    if (error) {
      return NextResponse.json(
        { error: "Failed to fetch followups." },
        { status: 500 }
      );
    }

    return NextResponse.json(followups);
  } catch (error) {
    console.error("Get followups error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
