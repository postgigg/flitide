import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const brandId = searchParams.get("brand_id");
    const productId = searchParams.get("product_id");

    if (!brandId) {
      return NextResponse.json(
        { error: "brand_id is required." },
        { status: 400 }
      );
    }

    const supabase = createServiceClient();

    let query = supabase
      .from("verdicts")
      .select("*, customers(name, email), products(name), followups(interval)")
      .eq("brand_id", brandId)
      .order("responded_at", { ascending: false });

    if (productId) {
      query = query.eq("product_id", productId);
    }

    const { data: verdicts, error } = await query;

    if (error) {
      return NextResponse.json(
        { error: "Failed to fetch verdicts." },
        { status: 500 }
      );
    }

    return NextResponse.json(verdicts);
  } catch (error) {
    console.error("Get verdicts error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
