import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { calculateRegretRate } from "@/lib/utils";

export async function POST(request: Request) {
  try {
    // Verify CRON_SECRET
    const authHeader = request.headers.get("authorization");
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    const supabase = createServiceClient();

    // Get all brands
    const { data: brands, error: brandsError } = await supabase
      .from("brands")
      .select("id")
      .eq("status", "active");

    if (brandsError || !brands) {
      return NextResponse.json(
        { error: "Failed to fetch brands." },
        { status: 500 }
      );
    }

    let alertsCreated = 0;

    for (const brand of brands) {
      // Get all products for this brand
      const { data: products } = await supabase
        .from("products")
        .select("id, name")
        .eq("brand_id", brand.id);

      if (!products || products.length === 0) continue;

      for (const product of products) {
        // Get recent verdicts (last 30 days)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const { data: recentVerdicts } = await supabase
          .from("verdicts")
          .select("would_buy_again, responded_at")
          .eq("product_id", product.id)
          .gte("responded_at", thirtyDaysAgo.toISOString());

        // Get previous period verdicts (30-60 days ago)
        const sixtyDaysAgo = new Date();
        sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60);

        const { data: prevVerdicts } = await supabase
          .from("verdicts")
          .select("would_buy_again")
          .eq("product_id", product.id)
          .gte("responded_at", sixtyDaysAgo.toISOString())
          .lt("responded_at", thirtyDaysAgo.toISOString());

        if (!recentVerdicts || recentVerdicts.length === 0) continue;

        const currentRegretRate = calculateRegretRate(recentVerdicts);
        const prevRegretRate = prevVerdicts && prevVerdicts.length > 0
          ? calculateRegretRate(prevVerdicts)
          : 0;

        const rateChange = currentRegretRate - prevRegretRate;

        // Spike alert: regret rate increased by 5+ percentage points
        if (rateChange >= 5 && prevVerdicts && prevVerdicts.length > 0) {
          // Check if we already created a similar alert recently
          const oneDayAgo = new Date();
          oneDayAgo.setDate(oneDayAgo.getDate() - 1);

          const { data: existingAlert } = await supabase
            .from("alerts")
            .select("id")
            .eq("brand_id", brand.id)
            .eq("product_id", product.id)
            .eq("type", "spike")
            .gte("created_at", oneDayAgo.toISOString())
            .limit(1);

          if (!existingAlert || existingAlert.length === 0) {
            await supabase.from("alerts").insert({
              brand_id: brand.id,
              product_id: product.id,
              type: "spike",
              message: `Regret rate for ${product.name} increased to ${currentRegretRate}%, up ${rateChange}% from the previous period.`,
              read: false,
            });
            alertsCreated++;
          }
        }

        // Milestone alert: regret rate dropped below 15%
        if (currentRegretRate < 15 && prevRegretRate >= 15) {
          const oneDayAgo = new Date();
          oneDayAgo.setDate(oneDayAgo.getDate() - 1);

          const { data: existingAlert } = await supabase
            .from("alerts")
            .select("id")
            .eq("brand_id", brand.id)
            .eq("product_id", product.id)
            .eq("type", "milestone")
            .gte("created_at", oneDayAgo.toISOString())
            .limit(1);

          if (!existingAlert || existingAlert.length === 0) {
            await supabase.from("alerts").insert({
              brand_id: brand.id,
              product_id: product.id,
              type: "milestone",
              message: `${product.name} regret rate dropped below 15% to ${currentRegretRate}%. Customer satisfaction is trending positively.`,
              read: false,
            });
            alertsCreated++;
          }
        }

        // Milestone alert: total verdicts milestones (100, 500, 1000)
        const { count: totalVerdicts } = await supabase
          .from("verdicts")
          .select("id", { count: "exact", head: true })
          .eq("product_id", product.id);

        if (totalVerdicts) {
          const milestones = [100, 500, 1000, 5000, 10000];
          for (const milestone of milestones) {
            if (totalVerdicts >= milestone) {
              // Check if this milestone alert already exists
              const { data: existingMilestone } = await supabase
                .from("alerts")
                .select("id")
                .eq("brand_id", brand.id)
                .eq("product_id", product.id)
                .eq("type", "milestone")
                .ilike("message", `%${milestone} verdict%`)
                .limit(1);

              if (!existingMilestone || existingMilestone.length === 0) {
                await supabase.from("alerts").insert({
                  brand_id: brand.id,
                  product_id: product.id,
                  type: "milestone",
                  message: `${product.name} has reached ${milestone.toLocaleString()} total verdicts collected.`,
                  read: false,
                });
                alertsCreated++;
              }
            }
          }
        }
      }
    }

    return NextResponse.json({
      alerts_created: alertsCreated,
      message: `Generated ${alertsCreated} alert(s).`,
    });
  } catch (error) {
    console.error("Generate alerts cron error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
