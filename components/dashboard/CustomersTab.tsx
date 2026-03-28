"use client";

import { useState } from "react";

/* ── mock data ─────────────────────────────────────────── */

type CustomerStatus = "awaiting" | "responded" | "overdue";

interface CheckIn {
  interval: string;
  status: "completed" | "pending" | "upcoming";
  verdict?: "relief" | "regret";
  comment?: string;
}

interface Customer {
  name: string;
  email: string;
  product: string;
  purchaseDate: string;
  status: CustomerStatus;
  stage: string;
  checkIns: CheckIn[];
}

const customers: Customer[] = [
  {
    name: "Sarah Chen",
    email: "sarah.chen@gmail.com",
    product: "Bike+ Gen 3",
    purchaseDate: "Sep 14, 2025",
    status: "responded",
    stage: "6mo check-in",
    checkIns: [
      { interval: "3mo", status: "completed", verdict: "relief", comment: "Love it so far. Screen is gorgeous, classes keep me motivated." },
      { interval: "6mo", status: "completed", verdict: "relief", comment: "Still riding 4x a week. Best purchase in years." },
      { interval: "12mo", status: "upcoming" },
    ],
  },
  {
    name: "Marcus Johnson",
    email: "marcus.j@outlook.com",
    product: "Row",
    purchaseDate: "Nov 2, 2025",
    status: "awaiting",
    stage: "3mo check-in",
    checkIns: [
      { interval: "3mo", status: "pending" },
      { interval: "6mo", status: "upcoming" },
      { interval: "12mo", status: "upcoming" },
    ],
  },
  {
    name: "Emily Rodriguez",
    email: "emily.r@yahoo.com",
    product: "Tread+",
    purchaseDate: "Jun 28, 2025",
    status: "responded",
    stage: "6mo check-in",
    checkIns: [
      { interval: "3mo", status: "completed", verdict: "relief", comment: "Great build quality. Running daily." },
      { interval: "6mo", status: "completed", verdict: "regret", comment: "Noise is louder than I expected. Neighbors complained." },
      { interval: "12mo", status: "upcoming" },
    ],
  },
  {
    name: "David Park",
    email: "d.park@gmail.com",
    product: "Guide",
    purchaseDate: "Aug 5, 2025",
    status: "overdue",
    stage: "3mo check-in",
    checkIns: [
      { interval: "3mo", status: "pending" },
      { interval: "6mo", status: "upcoming" },
      { interval: "12mo", status: "upcoming" },
    ],
  },
  {
    name: "Lisa Nakamura",
    email: "lisa.n@protonmail.com",
    product: "Bike+ Gen 3",
    purchaseDate: "Jul 12, 2025",
    status: "responded",
    stage: "6mo check-in",
    checkIns: [
      { interval: "3mo", status: "completed", verdict: "relief", comment: "Impressed by the auto-resistance feature." },
      { interval: "6mo", status: "completed", verdict: "regret", comment: "Seat started squeaking. Support was slow to respond." },
      { interval: "12mo", status: "upcoming" },
    ],
  },
  {
    name: "Tom Baker",
    email: "tom.baker@hotmail.com",
    product: "Row",
    purchaseDate: "Oct 19, 2025",
    status: "awaiting",
    stage: "3mo check-in",
    checkIns: [
      { interval: "3mo", status: "pending" },
      { interval: "6mo", status: "upcoming" },
      { interval: "12mo", status: "upcoming" },
    ],
  },
  {
    name: "Anika Patel",
    email: "anika.p@gmail.com",
    product: "Tread+",
    purchaseDate: "May 3, 2025",
    status: "responded",
    stage: "12mo check-in",
    checkIns: [
      { interval: "3mo", status: "completed", verdict: "relief", comment: "Solid machine. Love the incline range." },
      { interval: "6mo", status: "completed", verdict: "relief", comment: "Still going strong. Belt feels premium." },
      { interval: "12mo", status: "completed", verdict: "relief", comment: "Would absolutely buy again. Life-changing." },
    ],
  },
  {
    name: "Chris Morales",
    email: "chris.m@gmail.com",
    product: "Guide",
    purchaseDate: "Sep 22, 2025",
    status: "overdue",
    stage: "3mo check-in",
    checkIns: [
      { interval: "3mo", status: "pending" },
      { interval: "6mo", status: "upcoming" },
      { interval: "12mo", status: "upcoming" },
    ],
  },
];

const statusCounts = {
  all: customers.length,
  awaiting: customers.filter((c) => c.status === "awaiting").length,
  responded: customers.filter((c) => c.status === "responded").length,
  overdue: customers.filter((c) => c.status === "overdue").length,
};

/* ── helpers ───────────────────────────────────────────── */

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function statusBadgeClass(status: CustomerStatus) {
  switch (status) {
    case "responded":
      return "badge badge-relief";
    case "awaiting":
      return "badge badge-pending";
    case "overdue":
      return "badge badge-regret";
  }
}

/* ── component ─────────────────────────────────────────── */

export default function CustomersTab() {
  const [filter, setFilter] = useState<"all" | CustomerStatus>("all");
  const [search, setSearch] = useState("");
  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  const filtered = customers.filter((c) => {
    const matchesFilter = filter === "all" || c.status === filter;
    const matchesSearch =
      search === "" ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.product.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const filters: { key: "all" | CustomerStatus; label: string; count: number }[] = [
    { key: "all", label: "All", count: statusCounts.all },
    { key: "awaiting", label: "Awaiting", count: statusCounts.awaiting },
    { key: "responded", label: "Responded", count: statusCounts.responded },
    { key: "overdue", label: "Overdue", count: statusCounts.overdue },
  ];

  return (
    <div className="space-y-5">
      {/* Filters + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-center gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`btn text-xs ${filter === f.key ? "btn-primary" : "btn-ghost"}`}
            >
              {f.label}
              <span
                className="ml-1 px-1.5 py-0.5 rounded text-[8px]"
                style={{
                  backgroundColor:
                    filter === f.key ? "rgba(253,251,247,0.2)" : "rgba(28,25,23,0.06)",
                }}
              >
                {f.count}
              </span>
            </button>
          ))}
        </div>
        <div className="sm:ml-auto w-full sm:w-64">
          <input
            type="text"
            placeholder="Search customers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input"
          />
        </div>
      </div>

      {/* Customer list */}
      <div className="card p-0 overflow-hidden">
        {/* Header */}
        <div className="hidden md:grid grid-cols-[40px_1fr_1fr_1fr_100px_100px_120px] gap-3 px-4 py-2 border-b border-border">
          <span className="mono-label text-ink-faint" />
          <span className="mono-label text-ink-faint">Name</span>
          <span className="mono-label text-ink-faint">Product</span>
          <span className="mono-label text-ink-faint">Purchase Date</span>
          <span className="mono-label text-ink-faint">Status</span>
          <span className="mono-label text-ink-faint">Stage</span>
          <span />
        </div>

        {filtered.length === 0 && (
          <div className="px-4 py-8 text-center">
            <p className="text-sm text-ink-faint">No customers match your search.</p>
          </div>
        )}

        {filtered.map((c, i) => {
          const isOpen = expandedRow === i;
          return (
            <div key={c.email} className="border-t border-border first:border-t-0">
              <button
                onClick={() => setExpandedRow(isOpen ? null : i)}
                className="w-full grid grid-cols-1 md:grid-cols-[40px_1fr_1fr_1fr_100px_100px_120px] gap-3 px-4 py-3 text-left items-center hover:bg-sand-dark/40 transition-colors"
              >
                {/* Avatar */}
                <div className="w-8 h-8 rounded-full bg-sand-dark border border-border flex items-center justify-center">
                  <span className="mono-label" style={{ fontSize: 8 }}>
                    {initials(c.name)}
                  </span>
                </div>

                {/* Name + email */}
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink truncate">{c.name}</p>
                  <p className="text-xs text-ink-faint truncate">{c.email}</p>
                </div>

                {/* Product */}
                <span className="text-sm text-ink-secondary">{c.product}</span>

                {/* Purchase date */}
                <span className="text-sm text-ink-tertiary">{c.purchaseDate}</span>

                {/* Status */}
                <span className={statusBadgeClass(c.status)}>{c.status}</span>

                {/* Stage */}
                <span className="mono-label text-ink-tertiary" style={{ fontSize: 9 }}>
                  {c.stage}
                </span>

                {/* Expand chevron */}
                <div className="flex justify-end">
                  <svg
                    className="w-4 h-4 text-ink-faint transition-transform duration-200"
                    style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {/* Expanded content */}
              <div
                className="overflow-hidden transition-all duration-200 ease-in-out"
                style={{
                  maxHeight: isOpen ? "240px" : "0px",
                  opacity: isOpen ? 1 : 0,
                }}
              >
                <div className="px-4 pb-4 pt-1 ml-10">
                  <p className="mono-label text-ink-faint mb-3">Check-in Timeline</p>

                  <div className="flex items-start gap-0">
                    {c.checkIns.map((ci, idx) => (
                      <div key={ci.interval} className="flex items-start">
                        {/* Dot + label */}
                        <div className="flex flex-col items-center">
                          <div
                            className="w-3 h-3 rounded-full border-2"
                            style={{
                              borderColor:
                                ci.status === "completed"
                                  ? ci.verdict === "regret"
                                    ? "#C2410C"
                                    : "#15803D"
                                  : ci.status === "pending"
                                  ? "#92400E"
                                  : "#D6D3D1",
                              backgroundColor:
                                ci.status === "completed"
                                  ? ci.verdict === "regret"
                                    ? "#C2410C"
                                    : "#15803D"
                                  : "transparent",
                            }}
                          />
                          <span className="mono-label text-ink-faint mt-1">{ci.interval}</span>
                          {ci.verdict && (
                            <span
                              className={`badge mt-1 ${
                                ci.verdict === "regret" ? "badge-regret" : "badge-relief"
                              }`}
                              style={{ fontSize: 8 }}
                            >
                              {ci.verdict}
                            </span>
                          )}
                          {ci.comment && (
                            <p className="text-xs italic text-ink-tertiary mt-1 max-w-[180px] text-center">
                              &ldquo;{ci.comment}&rdquo;
                            </p>
                          )}
                        </div>

                        {/* Connector line */}
                        {idx < c.checkIns.length - 1 && (
                          <div
                            className="h-px mt-1.5 mx-2"
                            style={{
                              width: 40,
                              backgroundColor:
                                ci.status === "completed" ? "#A8A29E" : "#D6D3D1",
                            }}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
