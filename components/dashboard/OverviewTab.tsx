"use client";

import { useState } from "react";

/* ── mock data ─────────────────────────────────────────── */

const stats = [
  { label: "Regret Rate", value: "18.4%", trend: "-2.1%", positive: true },
  { label: "Total Verdicts", value: "1,247", trend: "+89", positive: true },
  { label: "Customers Tracked", value: "3,812", trend: "+214", positive: true },
  { label: "Response Rate", value: "62.7%", trend: "+4.3%", positive: true },
];

const barChartData = [
  { month: "Jul", satisfaction: 72, regret: 28 },
  { month: "Aug", satisfaction: 68, regret: 32 },
  { month: "Sep", satisfaction: 74, regret: 26 },
  { month: "Oct", satisfaction: 71, regret: 29 },
  { month: "Nov", satisfaction: 65, regret: 35 },
  { month: "Dec", satisfaction: 78, regret: 22 },
  { month: "Jan", satisfaction: 80, regret: 20 },
  { month: "Feb", satisfaction: 76, regret: 24 },
  { month: "Mar", satisfaction: 82, regret: 18 },
];

const products = [
  {
    name: "Bike+ Gen 3",
    regretRate: "14.2%",
    topRegret: "Seat comfort degrades after 6mo",
    topRelief: "Screen quality exceeded expectations",
  },
  {
    name: "Row",
    regretRate: "22.8%",
    topRegret: "Takes up more space than expected",
    topRelief: "Full-body workout variety",
  },
  {
    name: "Tread+",
    regretRate: "11.5%",
    topRegret: "Noise level higher than demo",
    topRelief: "Build quality feels premium",
  },
  {
    name: "Guide",
    regretRate: "31.4%",
    topRegret: "Camera tracking inconsistent",
    topRelief: "No equipment needed for most classes",
  },
];

/* ── component ─────────────────────────────────────────── */

export default function OverviewTab() {
  const [expandedProduct, setExpandedProduct] = useState<number | null>(null);

  const maxBar = 100;

  return (
    <div className="space-y-8">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="card">
            <p className="mono-label text-ink-tertiary mb-2">{s.label}</p>
            <p className="headline text-3xl text-ink">{s.value}</p>
            <p
              className="mt-1 text-xs font-medium"
              style={{ color: s.positive ? "#15803D" : "#C2410C" }}
            >
              {s.trend} vs last quarter
            </p>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <div className="card">
        <p className="mono-label text-ink-tertiary mb-5">
          Satisfaction vs Regret — Last 9 Months
        </p>

        <div className="flex items-end gap-3 h-48">
          {barChartData.map((d) => (
            <div key={d.month} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              {/* Stacked bars */}
              <div className="w-full flex flex-col items-center gap-0.5">
                <div
                  className="w-full rounded-sm"
                  style={{
                    height: `${(d.satisfaction / maxBar) * 140}px`,
                    backgroundColor: "#15803D",
                    opacity: 0.8,
                  }}
                />
                <div
                  className="w-full rounded-sm"
                  style={{
                    height: `${(d.regret / maxBar) * 140}px`,
                    backgroundColor: "#C2410C",
                    opacity: 0.8,
                  }}
                />
              </div>
              <span className="mono-label text-ink-faint mt-1">{d.month}</span>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-5 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: "#15803D", opacity: 0.8 }} />
            <span className="mono-label text-ink-tertiary">Satisfaction</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: "#C2410C", opacity: 0.8 }} />
            <span className="mono-label text-ink-tertiary">Regret</span>
          </div>
        </div>
      </div>

      {/* Product breakdown */}
      <div className="card p-0 overflow-hidden">
        <div className="px-4 pt-4 pb-2">
          <p className="mono-label text-ink-tertiary">Product Breakdown</p>
        </div>

        {products.map((p, i) => {
          const isOpen = expandedProduct === i;
          return (
            <div key={p.name} className="border-t border-border">
              <button
                onClick={() => setExpandedProduct(isOpen ? null : i)}
                className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-sand-dark/40 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-ink">{p.name}</span>
                  <span className="mono-label text-ink-faint">
                    Regret {p.regretRate}
                  </span>
                </div>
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
              </button>

              <div
                className="overflow-hidden transition-all duration-200 ease-in-out"
                style={{
                  maxHeight: isOpen ? "160px" : "0px",
                  opacity: isOpen ? 1 : 0,
                }}
              >
                <div className="px-4 pb-4 pt-1 space-y-2">
                  <div className="flex items-start gap-2">
                    <span className="badge badge-regret shrink-0">Regret</span>
                    <span className="text-sm text-ink-secondary">{p.topRegret}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="badge badge-relief shrink-0">Relief</span>
                    <span className="text-sm text-ink-secondary">{p.topRelief}</span>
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
