"use client";

/* ── mock data ─────────────────────────────────────────── */

interface Verdict {
  type: "regret" | "relief";
  product: string;
  interval: string;
  timeAgo: string;
  customerName: string;
  comment: string;
}

const verdicts: Verdict[] = [
  {
    type: "relief",
    product: "Bike+ Gen 3",
    interval: "6mo",
    timeAgo: "2 hours ago",
    customerName: "Sarah C.",
    comment: "Still riding 4x a week. Best purchase in years. The auto-resistance feature during classes is incredibly motivating.",
  },
  {
    type: "regret",
    product: "Row",
    interval: "3mo",
    timeAgo: "5 hours ago",
    customerName: "Marcus J.",
    comment: "Takes up way more space than I anticipated. The footprint shown online was misleading. Considering returning it.",
  },
  {
    type: "regret",
    product: "Tread+",
    interval: "6mo",
    timeAgo: "8 hours ago",
    customerName: "Emily R.",
    comment: "Noise is louder than expected. My downstairs neighbors have complained twice. Had to limit my running to daytime only.",
  },
  {
    type: "relief",
    product: "Tread+",
    interval: "12mo",
    timeAgo: "1 day ago",
    customerName: "Anika P.",
    comment: "Would absolutely buy again. This treadmill changed my routine. Belt still feels brand new after a full year.",
  },
  {
    type: "regret",
    product: "Guide",
    interval: "3mo",
    timeAgo: "1 day ago",
    customerName: "David P.",
    comment: "Camera tracking is inconsistent in low light. Had to rearrange my entire living room for it to work properly.",
  },
  {
    type: "regret",
    product: "Bike+ Gen 3",
    interval: "6mo",
    timeAgo: "2 days ago",
    customerName: "Lisa N.",
    comment: "Seat started squeaking at the 5-month mark. Support took 3 weeks to send a replacement part. Frustrating experience.",
  },
  {
    type: "relief",
    product: "Row",
    interval: "3mo",
    timeAgo: "2 days ago",
    customerName: "Tom B.",
    comment: "Full-body workout variety is unmatched. I've cancelled my gym membership. The form tracking is surprisingly accurate.",
  },
  {
    type: "relief",
    product: "Bike+ Gen 3",
    interval: "3mo",
    timeAgo: "3 days ago",
    customerName: "Jessica W.",
    comment: "Screen quality exceeded expectations. Music integration with Apple is seamless. Already seeing fitness improvements.",
  },
  {
    type: "regret",
    product: "Guide",
    interval: "6mo",
    timeAgo: "3 days ago",
    customerName: "Ryan K.",
    comment: "Feels abandoned software-wise. Only 2 updates in 6 months. The class library for strength is thin compared to cycling.",
  },
  {
    type: "relief",
    product: "Tread+",
    interval: "3mo",
    timeAgo: "4 days ago",
    customerName: "Michelle T.",
    comment: "Build quality feels premium. The slat belt is noticeably better than my previous treadmill. Worth every penny.",
  },
];

/* ── component ─────────────────────────────────────────── */

export default function VerdictsTab() {
  return (
    <div className="space-y-3">
      <p className="mono-label text-ink-tertiary">{verdicts.length} Recent Verdicts</p>

      {verdicts.map((v, i) => (
        <div key={i} className="card">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className={`badge ${v.type === "regret" ? "badge-regret" : "badge-relief"}`}>
              {v.type}
            </span>
            <span className="text-sm font-semibold text-ink">{v.product}</span>
            <span className="badge badge-pending">{v.interval}</span>
            <span className="text-xs text-ink-faint ml-auto">{v.timeAgo}</span>
          </div>

          <p className="text-sm text-ink-secondary italic leading-relaxed">
            &ldquo;{v.comment}&rdquo;
          </p>

          <p className="text-xs text-ink-faint mt-2">{v.customerName}</p>
        </div>
      ))}
    </div>
  );
}
