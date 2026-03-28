import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";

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

    // Calculate the date 7 days ago
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const cutoff = sevenDaysAgo.toISOString();

    // Find followups that were sent more than 7 days ago and still have status 'sent'
    const { data: overdueFollowups, error: fetchError } = await supabase
      .from("followups")
      .select("id")
      .eq("status", "sent")
      .lt("sent_at", cutoff);

    if (fetchError) {
      return NextResponse.json(
        { error: "Failed to fetch overdue followups." },
        { status: 500 }
      );
    }

    if (!overdueFollowups || overdueFollowups.length === 0) {
      return NextResponse.json({
        updated: 0,
        message: "No overdue followups found.",
      });
    }

    const ids = overdueFollowups.map((f: { id: string }) => f.id);

    // Update status to overdue
    const { error: updateError } = await supabase
      .from("followups")
      .update({ status: "overdue" })
      .in("id", ids);

    if (updateError) {
      return NextResponse.json(
        { error: "Failed to update overdue followups." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      updated: ids.length,
      message: `Marked ${ids.length} followup(s) as overdue.`,
    });
  } catch (error) {
    console.error("Check overdue cron error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
