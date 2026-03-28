import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { sendSMS, buildCheckInSMS } from "@/lib/twilio";
import { sendCheckInEmail } from "@/lib/resend";
import { getFirstName, getMonthsAgo } from "@/lib/utils";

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
    const now = new Date().toISOString();

    // Query followups that are due today or earlier and still scheduled
    const { data: followups, error } = await supabase
      .from("followups")
      .select("*, customers(name, email, phone, purchase_date), products(name), brands(name)")
      .eq("status", "scheduled")
      .lte("scheduled_for", now);

    if (error) {
      return NextResponse.json(
        { error: "Failed to fetch followups." },
        { status: 500 }
      );
    }

    if (!followups || followups.length === 0) {
      return NextResponse.json({ sent: 0, message: "No followups to send." });
    }

    let sentCount = 0;
    const errors: string[] = [];

    for (const followup of followups) {
      const customer = followup.customers as {
        name: string;
        email: string;
        phone: string | null;
        purchase_date: string;
      } | null;
      const product = followup.products as { name: string } | null;

      if (!customer || !product) {
        errors.push(`Followup ${followup.id}: missing customer or product data.`);
        continue;
      }

      const firstName = getFirstName(customer.name);
      const monthsAgo = getMonthsAgo(new Date(customer.purchase_date));
      const checkInUrl = `${process.env.NEXT_PUBLIC_APP_URL}/check-in/${followup.token}`;

      try {
        // Send email
        if (customer.email) {
          await sendCheckInEmail(
            customer.email,
            firstName,
            product.name,
            monthsAgo,
            checkInUrl
          );
        }

        // Send SMS if phone available
        if (customer.phone) {
          const smsBody = buildCheckInSMS(
            firstName,
            product.name,
            monthsAgo,
            checkInUrl
          );
          await sendSMS(customer.phone, smsBody);
        }

        // Update followup status to sent
        await supabase
          .from("followups")
          .update({
            status: "sent",
            sent_at: now,
          })
          .eq("id", followup.id);

        sentCount++;
      } catch (sendError) {
        console.error(`Failed to send followup ${followup.id}:`, sendError);
        errors.push(`Followup ${followup.id}: send failed.`);
      }
    }

    return NextResponse.json({
      sent: sentCount,
      total: followups.length,
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (error) {
    console.error("Send followups cron error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
