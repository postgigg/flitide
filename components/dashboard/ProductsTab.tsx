"use client";

import { useState } from "react";

/* ── mock data ─────────────────────────────────────────── */

interface Product {
  name: string;
  sku: string;
  price: string;
  regretRate: string;
  customerCount: number;
  verdictCount: number;
  qoqChange: string;
  qoqPositive: boolean;
  status: "Verified" | "At Risk";
  responseByInterval: { interval: string; rate: string }[];
  latestVerdicts: { verdict: "regret" | "relief"; customer: string; comment: string }[];
}

const products: Product[] = [
  {
    name: "Bike+ Gen 3",
    sku: "BK-PLUS-3",
    price: "$2,495",
    regretRate: "14.2%",
    customerCount: 1420,
    verdictCount: 486,
    qoqChange: "-3.1%",
    qoqPositive: true,
    status: "Verified",
    responseByInterval: [
      { interval: "3mo", rate: "78%" },
      { interval: "6mo", rate: "64%" },
      { interval: "12mo", rate: "51%" },
    ],
    latestVerdicts: [
      { verdict: "relief", customer: "Sarah C.", comment: "Still riding 4x a week. Best purchase in years." },
      { verdict: "regret", customer: "Lisa N.", comment: "Seat started squeaking. Support was slow." },
    ],
  },
  {
    name: "Row",
    sku: "RW-001",
    price: "$3,195",
    regretRate: "22.8%",
    customerCount: 890,
    verdictCount: 312,
    qoqChange: "+1.4%",
    qoqPositive: false,
    status: "At Risk",
    responseByInterval: [
      { interval: "3mo", rate: "71%" },
      { interval: "6mo", rate: "58%" },
      { interval: "12mo", rate: "42%" },
    ],
    latestVerdicts: [
      { verdict: "regret", customer: "Marcus J.", comment: "Takes up way more space than I anticipated." },
      { verdict: "relief", customer: "Tom B.", comment: "Full-body workout variety is unmatched." },
    ],
  },
  {
    name: "Tread+",
    sku: "TR-PLUS-2",
    price: "$3,495",
    regretRate: "11.5%",
    customerCount: 1105,
    verdictCount: 389,
    qoqChange: "-1.8%",
    qoqPositive: true,
    status: "Verified",
    responseByInterval: [
      { interval: "3mo", rate: "82%" },
      { interval: "6mo", rate: "69%" },
      { interval: "12mo", rate: "55%" },
    ],
    latestVerdicts: [
      { verdict: "relief", customer: "Anika P.", comment: "Would absolutely buy again. Life-changing." },
      { verdict: "regret", customer: "Emily R.", comment: "Noise is louder than expected. Neighbors complained." },
    ],
  },
  {
    name: "Guide",
    sku: "GD-001",
    price: "$295",
    regretRate: "31.4%",
    customerCount: 397,
    verdictCount: 60,
    qoqChange: "+5.2%",
    qoqPositive: false,
    status: "At Risk",
    responseByInterval: [
      { interval: "3mo", rate: "55%" },
      { interval: "6mo", rate: "38%" },
      { interval: "12mo", rate: "22%" },
    ],
    latestVerdicts: [
      { verdict: "regret", customer: "David P.", comment: "Camera tracking inconsistent in low light." },
      { verdict: "relief", customer: "Chris M.", comment: "No equipment needed for most classes." },
    ],
  },
];

/* ── component ─────────────────────────────────────────── */

export default function ProductsTab() {
  const [expandedProduct, setExpandedProduct] = useState<number | null>(null);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="mono-label text-ink-tertiary">{products.length} Products</p>
        <button className="btn btn-secondary">+ Add Product</button>
      </div>

      <div className="space-y-3">
        {products.map((p, i) => {
          const isOpen = expandedProduct === i;
          return (
            <div key={p.sku} className="card p-0 overflow-hidden">
              <button
                onClick={() => setExpandedProduct(isOpen ? null : i)}
                className="w-full px-4 py-4 text-left hover:bg-sand-dark/40 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  {/* Name + SKU */}
                  <div className="md:w-44">
                    <p className="text-sm font-semibold text-ink">{p.name}</p>
                    <p className="mono-label text-ink-faint mt-0.5">{p.sku}</p>
                  </div>

                  {/* Price */}
                  <div className="md:w-20">
                    <p className="mono-label text-ink-faint mb-0.5">Price</p>
                    <p className="text-sm text-ink-secondary">{p.price}</p>
                  </div>

                  {/* Regret Rate */}
                  <div className="md:w-24">
                    <p className="mono-label text-ink-faint mb-0.5">Regret</p>
                    <p className="text-sm font-semibold text-ink">{p.regretRate}</p>
                  </div>

                  {/* Customers */}
                  <div className="md:w-24">
                    <p className="mono-label text-ink-faint mb-0.5">Customers</p>
                    <p className="text-sm text-ink-secondary">{p.customerCount.toLocaleString()}</p>
                  </div>

                  {/* Verdicts */}
                  <div className="md:w-24">
                    <p className="mono-label text-ink-faint mb-0.5">Verdicts</p>
                    <p className="text-sm text-ink-secondary">{p.verdictCount}</p>
                  </div>

                  {/* QoQ */}
                  <div className="md:w-20">
                    <p className="mono-label text-ink-faint mb-0.5">QoQ</p>
                    <p
                      className="text-sm font-medium"
                      style={{ color: p.qoqPositive ? "#15803D" : "#C2410C" }}
                    >
                      {p.qoqChange}
                    </p>
                  </div>

                  {/* Status */}
                  <div className="md:flex-1 flex md:justify-end items-center gap-2">
                    <span
                      className={`badge ${
                        p.status === "Verified" ? "badge-relief" : "badge-regret"
                      }`}
                    >
                      {p.status}
                    </span>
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
                </div>
              </button>

              {/* Expanded */}
              <div
                className="overflow-hidden transition-all duration-200 ease-in-out"
                style={{
                  maxHeight: isOpen ? "320px" : "0px",
                  opacity: isOpen ? 1 : 0,
                }}
              >
                <div className="px-4 pb-4 pt-1 border-t border-border">
                  {/* Response rates */}
                  <p className="mono-label text-ink-faint mb-2 mt-2">Response Rate by Interval</p>
                  <div className="flex gap-6 mb-4">
                    {p.responseByInterval.map((r) => (
                      <div key={r.interval}>
                        <p className="mono-label text-ink-faint">{r.interval}</p>
                        <p className="text-lg font-semibold text-ink">{r.rate}</p>
                      </div>
                    ))}
                  </div>

                  {/* Latest verdicts */}
                  <p className="mono-label text-ink-faint mb-2">Latest Verdicts</p>
                  <div className="space-y-2">
                    {p.latestVerdicts.map((v, vi) => (
                      <div key={vi} className="flex items-start gap-2">
                        <span
                          className={`badge shrink-0 ${
                            v.verdict === "regret" ? "badge-regret" : "badge-relief"
                          }`}
                        >
                          {v.verdict}
                        </span>
                        <span className="text-xs font-semibold text-ink-secondary mr-1">
                          {v.customer}
                        </span>
                        <span className="text-sm italic text-ink-tertiary">
                          &ldquo;{v.comment}&rdquo;
                        </span>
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
