"use client";

export default function TopBar() {
  const brandName = "Peloton";
  const brandInitials = "PL";

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-cream">
      <div className="flex items-center gap-4">
        {/* Wordmark */}
        <span
          className="headline text-xl tracking-tight select-none"
          style={{ fontStyle: "italic" }}
        >
          FliTide
        </span>

        {/* Separator */}
        <div className="w-px h-5 bg-border" />

        {/* Dashboard label */}
        <span className="mono-label text-ink-tertiary">Dashboard</span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold text-ink-secondary">
          {brandName}
        </span>
        <div className="w-8 h-8 rounded-full bg-sand-dark border border-border flex items-center justify-center">
          <span className="mono-label text-ink-secondary" style={{ fontSize: 8 }}>
            {brandInitials}
          </span>
        </div>
      </div>
    </header>
  );
}
