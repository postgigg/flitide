import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { calculateRegretRate } from "@/lib/utils";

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

    // Fetch all verdicts for the brand
    const { data: verdicts, error } = await supabase
      .from("verdicts")
      .select("would_buy_again, product_id, products(name)")
      .eq("brand_id", brandId);

    if (error) {
      return NextResponse.json(
        { error: "Failed to fetch verdict stats." },
        { status: 500 }
      );
    }

    const allVerdicts = verdicts || [];
    const totalVerdicts = allVerdicts.length;
    const regretRate = calculateRegretRate(allVerdicts);

    // Group by product for breakdown
    const byProduct: Record<
      string,
      { product_id: string; product_name: string; verdicts: { would_buy_again: boolean }[] }
    > = {};

    for (const v of allVerdicts) {
      const pid = v.product_id;
      if (!byProduct[pid]) {
        const productData = v.products as unknown as { name: string } | null;
        byProduct[pid] = {
          product_id: pid,
          product_name: productData?.name || "Unknown",
          verdicts: [],
        };
      }
      byProduct[pid].verdicts.push({ would_buy_again: v.would_buy_again });
    }

    const productBreakdown = Object.values(byProduct).map((p) => ({
      product_id: p.product_id,
      product_name: p.product_name,
      total_verdicts: p.verdicts.length,
      regret_rate: calculateRegretRate(p.verdicts),
    }));

    return NextResponse.json({
      total_verdicts: totalVerdicts,
      regret_rate: regretRate,
      product_breakdown: productBreakdown,
    });
  } catch (error) {
    console.error("Verdict stats error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
