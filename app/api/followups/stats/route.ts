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

    // Fetch all followups for the brand
    const { data: followups, error } = await supabase
      .from("followups")
      .select("status")
      .eq("brand_id", brandId);

    if (error) {
      return NextResponse.json(
        { error: "Failed to fetch followup stats." },
        { status: 500 }
      );
    }

    const all = followups || [];
    const total = all.length;
    const scheduled = all.filter((f: { status: string }) => f.status === "scheduled").length;
    const sent = all.filter((f: { status: string }) => f.status === "sent").length;
    const responded = all.filter((f: { status: string }) => f.status === "responded").length;
    const overdue = all.filter((f: { status: string }) => f.status === "overdue").length;

    const responseRate =
      sent + responded > 0
        ? Math.round((responded / (sent + responded)) * 100)
        : 0;

    return NextResponse.json({
      total,
      scheduled,
      sent,
      responded,
      overdue,
      response_rate: responseRate,
    });
  } catch (error) {
    console.error("Followup stats error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
