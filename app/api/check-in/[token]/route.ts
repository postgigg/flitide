import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;
    const supabase = createServiceClient();

    // Fetch followup by token, joining product and brand info
    const { data: followup, error } = await supabase
      .from("followups")
      .select("*, customers(name, email, purchase_date), products(name), brands(name)")
      .eq("token", token)
      .single();

    if (error || !followup) {
      return NextResponse.json(
        { error: "Check-in not found or link has expired." },
        { status: 404 }
      );
    }

    // Don't allow re-submission if already responded
    if (followup.status === "responded") {
      return NextResponse.json(
        { error: "This check-in has already been completed." },
        { status: 410 }
      );
    }

    const customer = followup.customers as { name: string; email: string; purchase_date: string } | null;
    const product = followup.products as { name: string } | null;
    const brand = followup.brands as { name: string } | null;

    return NextResponse.json({
      product_name: product?.name || "Unknown Product",
      brand_name: brand?.name || "Unknown Brand",
      purchased_at: customer?.purchase_date || followup.scheduled_for,
      interval: followup.interval,
    });
  } catch (error) {
    console.error("Check-in GET error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;
    const body = await request.json();
    const { verdict, comment } = body;

    if (!verdict || (verdict !== "yes" && verdict !== "no")) {
      return NextResponse.json(
        { error: "verdict must be 'yes' or 'no'." },
        { status: 400 }
      );
    }

    const supabase = createServiceClient();

    // Fetch the followup
    const { data: followup, error: fetchError } = await supabase
      .from("followups")
      .select("*")
      .eq("token", token)
      .single();

    if (fetchError || !followup) {
      return NextResponse.json(
        { error: "Check-in not found." },
        { status: 404 }
      );
    }

    if (followup.status === "responded") {
      return NextResponse.json(
        { error: "This check-in has already been completed." },
        { status: 410 }
      );
    }

    const wouldBuyAgain = verdict === "yes";
    const now = new Date().toISOString();

    // Update followup status to responded
    const { error: updateError } = await supabase
      .from("followups")
      .update({
        status: "responded",
        responded_at: now,
      })
      .eq("id", followup.id);

    if (updateError) {
      return NextResponse.json(
        { error: "Failed to update check-in status." },
        { status: 500 }
      );
    }

    // Create verdict record
    const { error: verdictError } = await supabase
      .from("verdicts")
      .insert({
        brand_id: followup.brand_id,
        product_id: followup.product_id,
        customer_id: followup.customer_id,
        followup_id: followup.id,
        would_buy_again: wouldBuyAgain,
        comment: comment || null,
        responded_at: now,
      });

    if (verdictError) {
      console.error("Failed to create verdict:", verdictError);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Check-in POST error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
