"use client";

import { useState } from "react";
import TopBar from "@/components/dashboard/TopBar";
import OverviewTab from "@/components/dashboard/OverviewTab";
import CustomersTab from "@/components/dashboard/CustomersTab";
import ProductsTab from "@/components/dashboard/ProductsTab";
import VerdictsTab from "@/components/dashboard/VerdictsTab";
import KnowledgeTab from "@/components/dashboard/KnowledgeTab";
import AlertsTab from "@/components/dashboard/AlertsTab";

const tabs = [
  { key: "overview", label: "Overview" },
  { key: "customers", label: "Customers" },
  { key: "products", label: "Products" },
  { key: "verdicts", label: "Verdicts" },
  { key: "knowledge", label: "Knowledge" },
  { key: "alerts", label: "Alerts" },
] as const;

type TabKey = (typeof tabs)[number]["key"];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");

  return (
    <div className="min-h-screen bg-cream">
      <TopBar />

      {/* Tab navigation */}
      <nav className="flex border-b border-border px-6 bg-cream">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`tab ${activeTab === t.key ? "tab-active" : ""}`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {/* Content area */}
      <main className="max-w-6xl mx-auto px-6 py-6">
        {activeTab === "overview" && <OverviewTab />}
        {activeTab === "customers" && <CustomersTab />}
        {activeTab === "products" && <ProductsTab />}
        {activeTab === "verdicts" && <VerdictsTab />}
        {activeTab === "knowledge" && <KnowledgeTab />}
        {activeTab === "alerts" && <AlertsTab />}
      </main>
    </div>
  );
}
