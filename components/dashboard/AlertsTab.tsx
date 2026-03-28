"use client";

/* ── mock data ─────────────────────────────────────────── */

interface Alert {
  type: "spike" | "milestone";
  product: string;
  message: string;
  timestamp: string;
}

const alerts: Alert[] = [
  {
    type: "spike",
    product: "Guide",
    message: "Regret rate spiked to 31.4% this quarter, up 5.2% QoQ. Camera tracking complaints are the primary driver.",
    timestamp: "Today at 9:14 AM",
  },
  {
    type: "spike",
    product: "Row",
    message: "3-month regret rate increased to 28% from 22% last month. Space requirement complaints trending upward.",
    timestamp: "Yesterday at 3:22 PM",
  },
  {
    type: "milestone",
    product: "Tread+",
    message: "Regret rate dropped below 12% for the first time. Build quality sentiment at an all-time high across all intervals.",
    timestamp: "Yesterday at 11:05 AM",
  },
  {
    type: "spike",
    product: "Bike+ Gen 3",
    message: "Seat comfort complaints increased 18% month-over-month at the 6-month interval. Consider proactive outreach.",
    timestamp: "Mar 25 at 8:47 AM",
  },
  {
    type: "milestone",
    product: "Bike+ Gen 3",
    message: "Passed 1,000 total verdicts collected. Response rate holding steady at 64% across all intervals.",
    timestamp: "Mar 24 at 2:30 PM",
  },
  {
    type: "milestone",
    product: "Tread+",
    message: "12-month relief rate reached 89%. Highest long-term satisfaction score across all products.",
    timestamp: "Mar 23 at 10:15 AM",
  },
  {
    type: "spike",
    product: "Guide",
    message: "Response rate dropped to 38% at the 6-month interval. Customers may be disengaging from the product.",
    timestamp: "Mar 22 at 4:00 PM",
  },
  {
    type: "milestone",
    product: "Row",
    message: "Form tracking theme turned net-positive for the first time. Recent software update appears to have addressed complaints.",
    timestamp: "Mar 21 at 9:30 AM",
  },
];

/* ── component ─────────────────────────────────────────── */

export default function AlertsTab() {
  const spikes = alerts.filter((a) => a.type === "spike");
  const milestones = alerts.filter((a) => a.type === "milestone");

  return (
    <div className="space-y-8">
      {/* Spike alerts */}
      <div className="space-y-3">
        <p className="mono-label text-ink-tertiary">{spikes.length} Spike Alerts</p>

        {spikes.map((a, i) => (
          <div
            key={i}
            className="card"
            style={{
              borderLeft: "3px solid #C2410C",
            }}
          >
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-sm font-semibold text-ink">{a.product}</span>
              <span className="badge badge-regret">Spike</span>
              <span className="text-xs text-ink-faint ml-auto">{a.timestamp}</span>
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed">{a.message}</p>
          </div>
        ))}
      </div>

      {/* Milestone alerts */}
      <div className="space-y-3">
        <p className="mono-label text-ink-tertiary">{milestones.length} Milestones</p>

        {milestones.map((a, i) => (
          <div
            key={i}
            className="card"
            style={{
              borderLeft: "3px solid #15803D",
            }}
          >
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-sm font-semibold text-ink">{a.product}</span>
              <span className="badge badge-relief">Milestone</span>
              <span className="text-xs text-ink-faint ml-auto">{a.timestamp}</span>
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed">{a.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
