"use client";

import { useState, useRef, DragEvent, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";

/* ---------- Types ---------- */
interface CustomerRow {
  name: string;
  email: string;
  phone: string;
  product: string;
  purchase_date: string;
}

interface ManualCustomer {
  name: string;
  email: string;
  phone: string;
  purchase_date: string;
}

const EMPTY_MANUAL: ManualCustomer = {
  name: "",
  email: "",
  phone: "",
  purchase_date: "",
};

const STEP_LABELS = [
  "Product",
  "Customers",
  "Intervals",
  "Preview",
  "Launch",
];

/* ============================================================
   STEP INDICATOR
   ============================================================ */
function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-10">
      {Array.from({ length: total }, (_, i) => {
        const stepNum = i + 1;
        const isActive = stepNum === current;
        const isDone = stepNum < current;
        return (
          <div key={i} className="flex items-center gap-2">
            {/* Step dot + label */}
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={cn(
                  "w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-300",
                  isActive && "bg-burn text-cream",
                  isDone && "bg-burn/20 text-burn",
                  !isActive && !isDone && "bg-sand border border-border text-ink-faint"
                )}
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {isDone ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2.5 6L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  stepNum
                )}
              </div>
              <span
                className={cn(
                  "mono-label transition-colors duration-300",
                  isActive ? "text-ink" : isDone ? "text-burn" : "text-ink-faint"
                )}
                style={{ fontSize: "8px" }}
              >
                {STEP_LABELS[i]}
              </span>
            </div>
            {/* Connector line */}
            {i < total - 1 && (
              <div
                className={cn(
                  "w-8 h-px mb-4 transition-colors duration-300",
                  isDone ? "bg-burn/30" : "bg-border"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================
   MAIN ONBOARDING PAGE
   ============================================================ */
export default function OnboardingPage() {
  const router = useRouter();

  /* --- Step state --- */
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState<"forward" | "back">("forward");

  /* --- Step 1: Product --- */
  const [productName, setProductName] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState("");

  /* --- Step 2: Customers --- */
  const [uploadMode, setUploadMode] = useState<"csv" | "manual">("csv");
  const [csvRows, setCsvRows] = useState<CustomerRow[]>([]);
  const [csvError, setCsvError] = useState<string | null>(null);
  const [csvFileName, setCsvFileName] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [manualCustomers, setManualCustomers] = useState<ManualCustomer[]>([
    { ...EMPTY_MANUAL },
  ]);

  /* --- Step 3: Intervals --- */
  const [intervals, setIntervals] = useState({
    "3mo": true,
    "6mo": true,
    "12mo": true,
  });

  /* --- General --- */
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  /* ---------- Navigation helpers ---------- */
  function goNext() {
    setDirection("forward");
    setStep((s) => Math.min(s + 1, 5));
  }

  function goBack() {
    setDirection("back");
    setStep((s) => Math.max(s - 1, 1));
  }

  /* ---------- CSV parsing ---------- */
  function parseCSV(text: string) {
    const lines = text.trim().split("\n");
    if (lines.length < 2) {
      setCsvError("CSV must have a header row and at least one data row.");
      return;
    }

    const header = lines[0].toLowerCase().replace(/\r/g, "");
    const expectedCols = ["name", "email", "phone", "product", "purchase_date"];
    const headerCols = header.split(",").map((h) => h.trim());

    // Validate header
    const missingCols = expectedCols.filter((c) => !headerCols.includes(c));
    if (missingCols.length > 0) {
      setCsvError(
        `Missing columns: ${missingCols.join(", ")}. Expected: ${expectedCols.join(", ")}`
      );
      return;
    }

    const colIndex = expectedCols.reduce(
      (acc, col) => {
        acc[col] = headerCols.indexOf(col);
        return acc;
      },
      {} as Record<string, number>
    );

    const rows: CustomerRow[] = [];
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].replace(/\r/g, "").trim();
      if (!line) continue;
      const cells = line.split(",").map((c) => c.trim());

      if (cells.length < expectedCols.length) {
        setCsvError(`Row ${i + 1} has ${cells.length} columns, expected ${expectedCols.length}.`);
        return;
      }

      rows.push({
        name: cells[colIndex["name"]],
        email: cells[colIndex["email"]],
        phone: cells[colIndex["phone"]],
        product: cells[colIndex["product"]],
        purchase_date: cells[colIndex["purchase_date"]],
      });
    }

    if (rows.length === 0) {
      setCsvError("No valid data rows found.");
      return;
    }

    setCsvError(null);
    setCsvRows(rows);
  }

  function handleFile(file: File) {
    if (!file.name.endsWith(".csv")) {
      setCsvError("Please upload a .csv file.");
      return;
    }
    setCsvFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      parseCSV(text);
    };
    reader.readAsText(file);
  }

  function onDragOver(e: DragEvent) {
    e.preventDefault();
    setDragging(true);
  }

  function onDragLeave(e: DragEvent) {
    e.preventDefault();
    setDragging(false);
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function onFileSelect(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  /* ---------- Manual customers ---------- */
  function updateManualCustomer(
    index: number,
    field: keyof ManualCustomer,
    value: string
  ) {
    setManualCustomers((prev) =>
      prev.map((c, i) => (i === index ? { ...c, [field]: value } : c))
    );
  }

  function addManualRow() {
    setManualCustomers((prev) => [...prev, { ...EMPTY_MANUAL }]);
  }

  function removeManualRow(index: number) {
    setManualCustomers((prev) => prev.filter((_, i) => i !== index));
  }

  /* ---------- Computed values ---------- */
  const totalCustomers =
    uploadMode === "csv"
      ? csvRows.length
      : manualCustomers.filter((c) => c.name && c.email).length;

  const selectedIntervals = Object.entries(intervals)
    .filter(([, v]) => v)
    .map(([k]) => k);

  /* ---------- Step submission handlers ---------- */
  async function submitProduct() {
    setLoading(true);
    setApiError(null);
    try {
      const res = await fetch("/api/onboarding/product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: productName,
          sku: sku || null,
          price: price ? parseFloat(price) : null,
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        setApiError(data.error || "Failed to save product.");
        return;
      }
      goNext();
    } catch {
      setApiError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function submitCustomers() {
    setLoading(true);
    setApiError(null);

    const customers =
      uploadMode === "csv"
        ? csvRows
        : manualCustomers
            .filter((c) => c.name && c.email)
            .map((c) => ({
              ...c,
              product: productName,
            }));

    try {
      const res = await fetch("/api/onboarding/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customers }),
      });
      if (!res.ok) {
        const data = await res.json();
        setApiError(data.error || "Failed to save customers.");
        return;
      }
      goNext();
    } catch {
      setApiError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function submitIntervals() {
    setLoading(true);
    setApiError(null);
    try {
      const res = await fetch("/api/onboarding/intervals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ intervals: selectedIntervals }),
      });
      if (!res.ok) {
        const data = await res.json();
        setApiError(data.error || "Failed to save intervals.");
        return;
      }
      goNext();
    } catch {
      setApiError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLaunch() {
    setLoading(true);
    setApiError(null);
    try {
      const res = await fetch("/api/onboarding/launch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) {
        const data = await res.json();
        setApiError(data.error || "Failed to launch.");
        return;
      }
      router.push("/dashboard");
    } catch {
      setApiError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  /* ---------- Interval descriptions ---------- */
  const intervalInfo: Record<string, { label: string; desc: string }> = {
    "3mo": {
      label: "3 months",
      desc: "Early check-in while the product is still fresh. Catches initial buyer's remorse.",
    },
    "6mo": {
      label: "6 months",
      desc: "Mid-range assessment. The customer has lived with the product and formed a real opinion.",
    },
    "12mo": {
      label: "12 months",
      desc: "Long-term verdict. A full year reveals true satisfaction and durability.",
    },
  };

  /* ============================================================
     RENDER
     ============================================================ */
  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-10">
      {/* Wordmark */}
      <div className="mb-8">
        <Link href="/" className="headline text-2xl tracking-tight">
          Flip<span className="text-burn">Side</span>
        </Link>
      </div>

      {/* Step indicator */}
      <StepIndicator current={step} total={5} />

      {/* Step content area */}
      <div
        className="w-full max-w-lg transition-opacity duration-300"
        key={step}
        style={{
          animation: `${direction === "forward" ? "fadeSlideIn" : "fadeSlideInBack"} 0.3s ease-out`,
        }}
      >
        {/* ---- STEP 1: Add Product ---- */}
        {step === 1 && (
          <div>
            <h1 className="headline text-xl mb-1 text-center">
              Add Your First Product
            </h1>
            <p className="text-sm text-ink-tertiary text-center mb-8">
              What product do you want to track customer satisfaction for?
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="productName"
                  className="mono-label text-ink-tertiary"
                >
                  Product Name
                </label>
                <input
                  id="productName"
                  type="text"
                  className="input"
                  placeholder="e.g. Premium Leather Wallet"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  required
                  autoFocus
                />
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col gap-1.5 flex-1">
                  <label htmlFor="sku" className="mono-label text-ink-tertiary">
                    SKU
                    <span className="text-ink-faint ml-1">(optional)</span>
                  </label>
                  <input
                    id="sku"
                    type="text"
                    className="input"
                    placeholder="SKU-001"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-1.5 flex-1">
                  <label
                    htmlFor="price"
                    className="mono-label text-ink-tertiary"
                  >
                    Price
                    <span className="text-ink-faint ml-1">(optional)</span>
                  </label>
                  <input
                    id="price"
                    type="number"
                    className="input"
                    placeholder="99.00"
                    min="0"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>
              </div>

              {apiError && (
                <p className="text-burn text-sm" role="alert">
                  {apiError}
                </p>
              )}

              <button
                onClick={submitProduct}
                disabled={!productName.trim() || loading}
                className={cn(
                  "btn btn-primary w-full mt-2",
                  (!productName.trim() || loading) &&
                    "opacity-50 cursor-not-allowed"
                )}
              >
                {loading ? "Saving..." : "Continue"}
              </button>
            </div>
          </div>
        )}

        {/* ---- STEP 2: Upload Customers ---- */}
        {step === 2 && (
          <div>
            <h1 className="headline text-xl mb-1 text-center">
              Upload Customers
            </h1>
            <p className="text-sm text-ink-tertiary text-center mb-8">
              Import customers who purchased{" "}
              <span className="font-semibold text-ink">{productName}</span>.
            </p>

            {/* Toggle: CSV / Manual */}
            <div className="flex gap-2 mb-6">
              <button
                className={cn(
                  "btn flex-1",
                  uploadMode === "csv" ? "btn-primary" : "btn-secondary"
                )}
                onClick={() => setUploadMode("csv")}
              >
                Upload CSV
              </button>
              <button
                className={cn(
                  "btn flex-1",
                  uploadMode === "manual" ? "btn-primary" : "btn-secondary"
                )}
                onClick={() => setUploadMode("manual")}
              >
                Add Manually
              </button>
            </div>

            {uploadMode === "csv" && (
              <div>
                {/* Drop zone */}
                <div
                  onDragOver={onDragOver}
                  onDragLeave={onDragLeave}
                  onDrop={onDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={cn(
                    "card flex flex-col items-center justify-center py-10 cursor-pointer transition-all duration-200",
                    dragging && "border-burn bg-burn-light"
                  )}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv"
                    onChange={onFileSelect}
                    className="hidden"
                  />
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="mb-3 text-ink-faint"
                  >
                    <path
                      d="M12 16V4M12 4L8 8M12 4L16 8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M20 16V18C20 19.1046 19.1046 20 18 20H6C4.89543 20 4 19.1046 4 18V16"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {csvFileName ? (
                    <p className="text-sm text-ink">
                      {csvFileName}{" "}
                      <span className="text-ink-tertiary">
                        ({csvRows.length} rows)
                      </span>
                    </p>
                  ) : (
                    <>
                      <p className="text-sm text-ink-secondary">
                        Drag and drop a CSV file, or click to select
                      </p>
                      <p className="mono-label text-ink-faint mt-2">
                        name, email, phone, product, purchase_date
                      </p>
                    </>
                  )}
                </div>

                {csvError && (
                  <p className="text-burn text-sm mt-3" role="alert">
                    {csvError}
                  </p>
                )}

                {/* Preview table */}
                {csvRows.length > 0 && (
                  <div className="mt-4 overflow-x-auto">
                    <p className="mono-label text-ink-tertiary mb-2">
                      Preview (first {Math.min(csvRows.length, 5)} rows)
                    </p>
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr>
                          <th className="mono-label text-ink-tertiary text-left py-2 px-2 border-b border-border">
                            Name
                          </th>
                          <th className="mono-label text-ink-tertiary text-left py-2 px-2 border-b border-border">
                            Email
                          </th>
                          <th className="mono-label text-ink-tertiary text-left py-2 px-2 border-b border-border">
                            Phone
                          </th>
                          <th className="mono-label text-ink-tertiary text-left py-2 px-2 border-b border-border">
                            Product
                          </th>
                          <th className="mono-label text-ink-tertiary text-left py-2 px-2 border-b border-border">
                            Date
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {csvRows.slice(0, 5).map((row, i) => (
                          <tr key={i}>
                            <td className="py-1.5 px-2 border-b border-border/50 text-ink-secondary">
                              {row.name}
                            </td>
                            <td className="py-1.5 px-2 border-b border-border/50 text-ink-secondary">
                              {row.email}
                            </td>
                            <td className="py-1.5 px-2 border-b border-border/50 text-ink-secondary">
                              {row.phone}
                            </td>
                            <td className="py-1.5 px-2 border-b border-border/50 text-ink-secondary">
                              {row.product}
                            </td>
                            <td className="py-1.5 px-2 border-b border-border/50 text-ink-secondary">
                              {row.purchase_date}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {csvRows.length > 5 && (
                      <p className="text-xs text-ink-faint mt-2">
                        + {csvRows.length - 5} more rows
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {uploadMode === "manual" && (
              <div className="flex flex-col gap-4">
                {manualCustomers.map((customer, i) => (
                  <div key={i} className="card">
                    <div className="flex items-center justify-between mb-3">
                      <span className="mono-label text-ink-tertiary">
                        Customer {i + 1}
                      </span>
                      {manualCustomers.length > 1 && (
                        <button
                          onClick={() => removeManualRow(i)}
                          className="text-ink-faint hover:text-burn text-sm transition-colors"
                          aria-label={`Remove customer ${i + 1}`}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                          >
                            <path
                              d="M4 4L12 12M12 4L4 12"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                            />
                          </svg>
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1">
                        <label className="mono-label text-ink-faint">
                          Name
                        </label>
                        <input
                          type="text"
                          className="input"
                          placeholder="Jane Smith"
                          value={customer.name}
                          onChange={(e) =>
                            updateManualCustomer(i, "name", e.target.value)
                          }
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="mono-label text-ink-faint">
                          Email
                        </label>
                        <input
                          type="email"
                          className="input"
                          placeholder="jane@email.com"
                          value={customer.email}
                          onChange={(e) =>
                            updateManualCustomer(i, "email", e.target.value)
                          }
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="mono-label text-ink-faint">
                          Phone
                        </label>
                        <input
                          type="tel"
                          className="input"
                          placeholder="+1 555-0123"
                          value={customer.phone}
                          onChange={(e) =>
                            updateManualCustomer(i, "phone", e.target.value)
                          }
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="mono-label text-ink-faint">
                          Purchase Date
                        </label>
                        <input
                          type="date"
                          className="input"
                          value={customer.purchase_date}
                          onChange={(e) =>
                            updateManualCustomer(
                              i,
                              "purchase_date",
                              e.target.value
                            )
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  onClick={addManualRow}
                  className="btn btn-secondary w-full"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                  >
                    <path
                      d="M7 2V12M2 7H12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  Add Another Customer
                </button>
              </div>
            )}

            {apiError && (
              <p className="text-burn text-sm mt-4" role="alert">
                {apiError}
              </p>
            )}

            <div className="flex gap-3 mt-6">
              <button onClick={goBack} className="btn btn-secondary flex-1">
                Back
              </button>
              <button
                onClick={submitCustomers}
                disabled={totalCustomers === 0 || loading}
                className={cn(
                  "btn btn-primary flex-1",
                  (totalCustomers === 0 || loading) &&
                    "opacity-50 cursor-not-allowed"
                )}
              >
                {loading
                  ? "Saving..."
                  : `Continue (${totalCustomers} customer${totalCustomers !== 1 ? "s" : ""})`}
              </button>
            </div>
          </div>
        )}

        {/* ---- STEP 3: Intervals ---- */}
        {step === 3 && (
          <div>
            <h1 className="headline text-xl mb-1 text-center">
              Set Follow-up Intervals
            </h1>
            <p className="text-sm text-ink-tertiary text-center mb-8">
              When should we check in with your customers after their purchase?
            </p>

            <div className="flex flex-col gap-3">
              {(["3mo", "6mo", "12mo"] as const).map((key) => (
                <label
                  key={key}
                  className={cn(
                    "card flex items-start gap-4 cursor-pointer transition-all duration-200",
                    intervals[key] && "border-burn/40 bg-burn-light"
                  )}
                >
                  <input
                    type="checkbox"
                    checked={intervals[key]}
                    onChange={(e) =>
                      setIntervals((prev) => ({
                        ...prev,
                        [key]: e.target.checked,
                      }))
                    }
                    className="mt-0.5 w-4 h-4 accent-burn shrink-0"
                  />
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {intervalInfo[key].label}
                    </p>
                    <p className="text-xs text-ink-tertiary mt-0.5 leading-relaxed">
                      {intervalInfo[key].desc}
                    </p>
                  </div>
                </label>
              ))}
            </div>

            {apiError && (
              <p className="text-burn text-sm mt-4" role="alert">
                {apiError}
              </p>
            )}

            <div className="flex gap-3 mt-6">
              <button onClick={goBack} className="btn btn-secondary flex-1">
                Back
              </button>
              <button
                onClick={submitIntervals}
                disabled={selectedIntervals.length === 0 || loading}
                className={cn(
                  "btn btn-primary flex-1",
                  (selectedIntervals.length === 0 || loading) &&
                    "opacity-50 cursor-not-allowed"
                )}
              >
                {loading ? "Saving..." : "Continue"}
              </button>
            </div>
          </div>
        )}

        {/* ---- STEP 4: Preview ---- */}
        {step === 4 && (
          <div>
            <h1 className="headline text-xl mb-1 text-center">
              Check-in Preview
            </h1>
            <p className="text-sm text-ink-tertiary text-center mb-8">
              Here is what your customers will see when they receive a check-in.
            </p>

            {/* Phone frame */}
            <div className="flex justify-center">
              <div
                className="relative bg-ink rounded-[24px] p-2 w-[280px]"
                style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}
              >
                {/* Notch */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-ink rounded-b-xl z-10" />

                {/* Screen */}
                <div className="bg-cream rounded-[18px] overflow-hidden">
                  {/* Status bar placeholder */}
                  <div className="h-8" />

                  {/* Content */}
                  <div className="px-5 py-4 text-center">
                    <p
                      className="text-xs text-ink-tertiary mb-4"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      flitide check-in
                    </p>

                    <p className="text-sm text-ink-secondary mb-1">
                      You bought
                    </p>
                    <p className="headline text-base text-ink mb-4">
                      {productName}
                    </p>

                    <p className="text-sm text-ink-secondary mb-5 leading-relaxed">
                      Knowing what you know now, would you buy it again?
                    </p>

                    {/* Mock buttons */}
                    <div className="flex flex-col gap-2.5 mb-4">
                      <div className="bg-sage text-cream text-xs font-medium py-2.5 rounded-[3px]" style={{ fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "1.2px" }}>
                        Yes, I would
                      </div>
                      <div className="bg-burn text-cream text-xs font-medium py-2.5 rounded-[3px]" style={{ fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "1.2px" }}>
                        No, I wouldn&apos;t
                      </div>
                    </div>

                    <p className="text-[10px] text-ink-faint">
                      Powered by FliTide
                    </p>
                  </div>

                  {/* Bottom padding */}
                  <div className="h-4" />
                </div>

                {/* Home indicator */}
                <div className="flex justify-center py-1.5">
                  <div className="w-16 h-1 bg-ink-faint rounded-full" />
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button onClick={goBack} className="btn btn-secondary flex-1">
                Back
              </button>
              <button
                onClick={goNext}
                className="btn btn-primary flex-1"
              >
                Looks Good
              </button>
            </div>
          </div>
        )}

        {/* ---- STEP 5: Launch ---- */}
        {step === 5 && (
          <div className="text-center">
            <div className="mb-6">
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                className="mx-auto mb-4 text-sage"
              >
                <circle
                  cx="24"
                  cy="24"
                  r="22"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="rgba(21, 128, 61, 0.06)"
                />
                <path
                  d="M15 24L21 30L33 18"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <h1 className="headline text-2xl mb-2">You&apos;re ready to go</h1>
              <p className="text-sm text-ink-tertiary">
                Everything is set up. Here is a summary of your configuration.
              </p>
            </div>

            {/* Summary card */}
            <div className="card text-left mb-6">
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <span className="mono-label text-ink-tertiary">Product</span>
                  <span className="text-sm font-medium text-ink">
                    {productName}
                  </span>
                </div>
                <div className="h-px bg-border/60" />
                <div className="flex justify-between items-center">
                  <span className="mono-label text-ink-tertiary">
                    Customers
                  </span>
                  <span className="text-sm font-medium text-ink">
                    {totalCustomers}
                  </span>
                </div>
                <div className="h-px bg-border/60" />
                <div className="flex justify-between items-center">
                  <span className="mono-label text-ink-tertiary">
                    Check-in intervals
                  </span>
                  <span className="text-sm font-medium text-ink">
                    {selectedIntervals
                      .map((k) => intervalInfo[k].label)
                      .join(", ")}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm text-ink-secondary mb-6">
              <span className="font-semibold text-ink">{totalCustomers}</span>{" "}
              customer{totalCustomers !== 1 ? "s" : ""} will receive check-ins
              at your selected intervals.
            </p>

            {apiError && (
              <p className="text-burn text-sm mb-4" role="alert">
                {apiError}
              </p>
            )}

            <div className="flex gap-3">
              <button onClick={goBack} className="btn btn-secondary flex-1">
                Back
              </button>
              <button
                onClick={handleLaunch}
                disabled={loading}
                className={cn(
                  "btn btn-primary flex-1",
                  loading && "opacity-70 cursor-not-allowed"
                )}
              >
                {loading ? "Launching..." : "Launch FliTide"}
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
