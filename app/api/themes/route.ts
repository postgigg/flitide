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
      .from("themes")
      .select("*, products(name)")
      .eq("brand_id", brandId)
      .order("mentions", { ascending: false });

    if (productId) {
      query = query.eq("product_id", productId);
    }

    const { data: themes, error } = await query;

    if (error) {
      return NextResponse.json(
        { error: "Failed to fetch themes." },
        { status: 500 }
      );
    }

    return NextResponse.json(themes);
  } catch (error) {
    console.error("Get themes error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
