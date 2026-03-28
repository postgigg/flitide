import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const brandId = searchParams.get("brand_id");

    if (!brandId) {
      return NextResponse.json(
        { error: "brand_id is required." },
        { status: 400 }
      );
    }

    const supabase = createServiceClient();

    // Fetch alerts, unread first, then by created_at descending
    const { data: alerts, error } = await supabase
      .from("alerts")
      .select("*, products(name)")
      .eq("brand_id", brandId)
      .order("read", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        { error: "Failed to fetch alerts." },
        { status: 500 }
      );
    }

    return NextResponse.json(alerts);
  } catch (error) {
    console.error("Get alerts error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
