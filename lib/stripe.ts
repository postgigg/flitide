import Stripe from "stripe";

let _stripe: Stripe | null = null;

export function getStripe() {
  if (!_stripe) {
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: "2026-03-25.dahlia",
      typescript: true,
    });
  }
  return _stripe;
}

export const PLANS = {
  starter: {
    name: "Starter",
    price: 14900, // cents
    customerLimit: 500,
    intervals: ["3mo", "6mo"],
    features: ["500 customers/month", "3 & 6 month check-ins", "Regret rate dashboard"],
  },
  growth: {
    name: "Growth",
    price: 39900,
    customerLimit: 5000,
    intervals: ["3mo", "6mo", "12mo"],
    features: [
      "5,000 customers/month",
      "3/6/12 month check-ins",
      "Knowledge base",
      "Benchmarking",
      "Verified badge eligibility",
    ],
  },
  enterprise: {
    name: "Enterprise",
    price: null,
    customerLimit: Infinity,
    intervals: ["3mo", "6mo", "12mo"],
    features: ["Unlimited", "API access", "White-label", "Custom intervals"],
  },
} as const;
