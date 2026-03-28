import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { createServiceClient } from "@/lib/supabase";
import Stripe from "stripe";

export async function POST(request: Request) {
  try {
    const body = await request.text();
    const signature = request.headers.get("stripe-signature");

    if (!signature) {
      return NextResponse.json(
        { error: "Missing stripe-signature header." },
        { status: 400 }
      );
    }

    let event: Stripe.Event;

    try {
      event = getStripe().webhooks.constructEvent(
        body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET!
      );
    } catch (err) {
      console.error("Stripe webhook verification failed:", err);
      return NextResponse.json(
        { error: "Webhook signature verification failed." },
        { status: 400 }
      );
    }

    const supabase = createServiceClient();

    switch (event.type) {
      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;

        // Look up brand by stripe_customer_id
        const { data: brand } = await supabase
          .from("brands")
          .select("id")
          .eq("stripe_customer_id", customerId)
          .single();

        if (!brand) {
          console.error("No brand found for Stripe customer:", customerId);
          break;
        }

        // Determine plan from price
        const priceId = subscription.items.data[0]?.price?.id;
        let plan = "starter";

        if (priceId) {
          if (priceId === process.env.STRIPE_GROWTH_PRICE_ID) {
            plan = "growth";
          } else if (priceId === process.env.STRIPE_ENTERPRISE_PRICE_ID) {
            plan = "enterprise";
          }
        }

        const status = subscription.status === "active" ? "active" : "inactive";

        await supabase
          .from("brands")
          .update({
            plan,
            subscription_status: status,
            stripe_subscription_id: subscription.id,
          })
          .eq("id", brand.id);

        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;

        const { data: brand } = await supabase
          .from("brands")
          .select("id")
          .eq("stripe_customer_id", customerId)
          .single();

        if (!brand) {
          console.error("No brand found for Stripe customer:", customerId);
          break;
        }

        await supabase
          .from("brands")
          .update({
            plan: "starter",
            subscription_status: "cancelled",
            stripe_subscription_id: null,
          })
          .eq("id", brand.id);

        break;
      }

      default:
        // Unhandled event type
        break;
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Stripe webhook error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
