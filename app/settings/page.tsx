"use client";

import { useState } from "react";
import Link from "next/link";

/* ── mock data ─────────────────────────────────────────── */

const mockTeamMembers = [
  { name: "Sarah Chen", email: "sarah@peloton.com", role: "Admin" },
  { name: "Marcus Rivera", email: "marcus@peloton.com", role: "Viewer" },
];

const mockPlan = {
  name: "Growth",
  price: "$399/mo",
  isStarter: false,
};

const mockVerified = {
  eligible: false,
  regretRate: 18.4,
  monthsActive: 4,
  totalVerdicts: 1247,
};

/* ── component ─────────────────────────────────────────── */

export default function SettingsPage() {
  /* ── Company Info state ── */
  const [companyName, setCompanyName] = useState("Peloton");
  const [isDragging, setIsDragging] = useState(false);
  const [companySaved, setCompanySaved] = useState(false);

  /* ── Follow-up Intervals state ── */
  const [intervals, setIntervals] = useState({
    threeMonth: true,
    sixMonth: true,
    twelveMonth: false,
  });
  const [intervalsSaved, setIntervalsSaved] = useState(false);

  /* ── Notification Preferences state ── */
  const [notifications, setNotifications] = useState({
    newVerdicts: true,
    weeklyDigest: true,
    spikeAlerts: false,
  });
  const [notifSaved, setNotifSaved] = useState(false);

  /* ── Team Members state ── */
  const [showInvite, setShowInvite] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteSent, setInviteSent] = useState(false);

  /* ── Save handlers ── */
  const flashSave = (setter: (v: boolean) => void) => {
    setter(true);
    setTimeout(() => setter(false), 2000);
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* ── Top Bar ── */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-cream">
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="flex items-center justify-center w-8 h-8 rounded-[3px] border border-border hover:bg-sand transition-colors"
            aria-label="Back to dashboard"
          >
            <svg
              className="w-4 h-4 text-ink-secondary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </Link>

          {/* Wordmark */}
          <span
            className="headline text-xl tracking-tight select-none"
            style={{ fontStyle: "italic" }}
          >
            FliTide
          </span>

          {/* Separator */}
          <div className="w-px h-5 bg-border" />

          {/* Settings label */}
          <span className="mono-label text-ink-tertiary">Settings</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-ink-secondary">Peloton</span>
          <div className="w-8 h-8 rounded-full bg-sand-dark border border-border flex items-center justify-center">
            <span className="mono-label text-ink-secondary" style={{ fontSize: 8 }}>
              PL
            </span>
          </div>
        </div>
      </header>

      {/* ── Content ── */}
      <main className="max-w-2xl mx-auto px-6 py-8 space-y-8">

        {/* ━━━━ 1. Company Info ━━━━ */}
        <section className="card space-y-5">
          <p className="mono-label text-ink-tertiary">Company Info</p>

          <div className="space-y-4">
            {/* Company name */}
            <div className="space-y-1.5">
              <label className="mono-label text-ink-faint">Company Name</label>
              <input
                type="text"
                className="input"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Your company name"
              />
            </div>

            {/* Logo upload */}
            <div className="space-y-1.5">
              <label className="mono-label text-ink-faint">Logo</label>
              <div
                className="border-2 border-dashed rounded-[4px] px-6 py-8 text-center transition-colors cursor-pointer"
                style={{
                  borderColor: isDragging ? "#C2410C" : "#D6D3D1",
                  backgroundColor: isDragging ? "rgba(194, 65, 12, 0.03)" : "#FDFBF7",
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                }}
              >
                <svg
                  className="w-8 h-8 mx-auto mb-2 text-ink-faint"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                  />
                </svg>
                <p className="text-sm text-ink-secondary mb-1">
                  Drag & drop your logo here
                </p>
                <p className="text-xs text-ink-faint">
                  PNG, SVG, or JPG up to 2 MB
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="btn btn-primary"
              onClick={() => flashSave(setCompanySaved)}
            >
              Save
            </button>
            {companySaved && (
              <span className="text-xs text-sage font-medium">Saved</span>
            )}
          </div>
        </section>

        {/* ━━━━ 2. Follow-up Intervals ━━━━ */}
        <section className="card space-y-5">
          <div>
            <p className="mono-label text-ink-tertiary">Follow-up Intervals</p>
            <p className="text-sm text-ink-secondary mt-2 leading-relaxed">
              Choose when FliTide reaches out to customers after purchase. Each interval captures a different dimension of long-term satisfaction.
            </p>
          </div>

          <div className="space-y-3">
            {/* 3 month */}
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={intervals.threeMonth}
                onChange={(e) =>
                  setIntervals((prev) => ({ ...prev, threeMonth: e.target.checked }))
                }
                className="mt-0.5 w-4 h-4 rounded-[3px] border-border text-burn accent-burn cursor-pointer"
              />
              <div>
                <span className="text-sm font-semibold text-ink group-hover:text-burn transition-colors">
                  3-month check-in
                </span>
                <p className="text-xs text-ink-tertiary mt-0.5 leading-relaxed">
                  Early read on buyer&#39;s remorse. Catches setup frustrations and unmet expectations while they&#39;re still fresh.
                </p>
              </div>
            </label>

            {/* 6 month */}
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={intervals.sixMonth}
                onChange={(e) =>
                  setIntervals((prev) => ({ ...prev, sixMonth: e.target.checked }))
                }
                className="mt-0.5 w-4 h-4 rounded-[3px] border-border text-burn accent-burn cursor-pointer"
              />
              <div>
                <span className="text-sm font-semibold text-ink group-hover:text-burn transition-colors">
                  6-month check-in
                </span>
                <p className="text-xs text-ink-tertiary mt-0.5 leading-relaxed">
                  The honeymoon is over. This interval reveals whether the product has become part of daily life or started collecting dust.
                </p>
              </div>
            </label>

            {/* 12 month */}
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={intervals.twelveMonth}
                onChange={(e) =>
                  setIntervals((prev) => ({ ...prev, twelveMonth: e.target.checked }))
                }
                className="mt-0.5 w-4 h-4 rounded-[3px] border-border text-burn accent-burn cursor-pointer"
              />
              <div>
                <span className="text-sm font-semibold text-ink group-hover:text-burn transition-colors">
                  12-month check-in
                </span>
                <p className="text-xs text-ink-tertiary mt-0.5 leading-relaxed">
                  The true verdict. A full year of ownership gives the most honest signal on whether a customer would buy it again.
                </p>
              </div>
            </label>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="btn btn-primary"
              onClick={() => flashSave(setIntervalsSaved)}
            >
              Save
            </button>
            {intervalsSaved && (
              <span className="text-xs text-sage font-medium">Saved</span>
            )}
          </div>
        </section>

        {/* ━━━━ 3. Notification Preferences ━━━━ */}
        <section className="card space-y-5">
          <p className="mono-label text-ink-tertiary">Notification Preferences</p>

          <div className="space-y-4">
            {/* New verdicts toggle */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-ink">New verdict emails</p>
                <p className="text-xs text-ink-tertiary mt-0.5">
                  Get notified each time a customer submits a verdict.
                </p>
              </div>
              <button
                role="switch"
                aria-checked={notifications.newVerdicts}
                onClick={() =>
                  setNotifications((prev) => ({
                    ...prev,
                    newVerdicts: !prev.newVerdicts,
                  }))
                }
                className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border border-border transition-colors duration-200"
                style={{
                  backgroundColor: notifications.newVerdicts ? "#C2410C" : "#D6D3D1",
                }}
              >
                <span
                  className="pointer-events-none inline-block h-5 w-5 rounded-full bg-cream shadow-sm transition-transform duration-200"
                  style={{
                    transform: notifications.newVerdicts
                      ? "translateX(20px)"
                      : "translateX(0px)",
                  }}
                />
              </button>
            </div>

            <div className="border-t border-border" />

            {/* Weekly digest toggle */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-ink">Weekly digest</p>
                <p className="text-xs text-ink-tertiary mt-0.5">
                  A Monday morning summary of the past week&#39;s verdicts, trends, and alerts.
                </p>
              </div>
              <button
                role="switch"
                aria-checked={notifications.weeklyDigest}
                onClick={() =>
                  setNotifications((prev) => ({
                    ...prev,
                    weeklyDigest: !prev.weeklyDigest,
                  }))
                }
                className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border border-border transition-colors duration-200"
                style={{
                  backgroundColor: notifications.weeklyDigest ? "#C2410C" : "#D6D3D1",
                }}
              >
                <span
                  className="pointer-events-none inline-block h-5 w-5 rounded-full bg-cream shadow-sm transition-transform duration-200"
                  style={{
                    transform: notifications.weeklyDigest
                      ? "translateX(20px)"
                      : "translateX(0px)",
                  }}
                />
              </button>
            </div>

            <div className="border-t border-border" />

            {/* Spike alerts toggle */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-ink">Spike alerts</p>
                <p className="text-xs text-ink-tertiary mt-0.5">
                  Immediate notification when a product&#39;s regret rate jumps significantly.
                </p>
              </div>
              <button
                role="switch"
                aria-checked={notifications.spikeAlerts}
                onClick={() =>
                  setNotifications((prev) => ({
                    ...prev,
                    spikeAlerts: !prev.spikeAlerts,
                  }))
                }
                className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border border-border transition-colors duration-200"
                style={{
                  backgroundColor: notifications.spikeAlerts ? "#C2410C" : "#D6D3D1",
                }}
              >
                <span
                  className="pointer-events-none inline-block h-5 w-5 rounded-full bg-cream shadow-sm transition-transform duration-200"
                  style={{
                    transform: notifications.spikeAlerts
                      ? "translateX(20px)"
                      : "translateX(0px)",
                  }}
                />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="btn btn-primary"
              onClick={() => flashSave(setNotifSaved)}
            >
              Save
            </button>
            {notifSaved && (
              <span className="text-xs text-sage font-medium">Saved</span>
            )}
          </div>
        </section>

        {/* ━━━━ 4. Team Members ━━━━ */}
        <section className="card space-y-5">
          <p className="mono-label text-ink-tertiary">Team Members</p>

          <div className="space-y-0">
            {mockTeamMembers.map((member, i) => (
              <div
                key={member.email}
                className={`flex items-center justify-between py-3 ${
                  i > 0 ? "border-t border-border" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-sand-dark border border-border flex items-center justify-center">
                    <span
                      className="mono-label text-ink-secondary"
                      style={{ fontSize: 8 }}
                    >
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">{member.name}</p>
                    <p className="text-xs text-ink-tertiary">{member.email}</p>
                  </div>
                </div>
                <span
                  className="badge"
                  style={{
                    backgroundColor:
                      member.role === "Admin"
                        ? "rgba(194, 65, 12, 0.06)"
                        : "rgba(146, 64, 14, 0.06)",
                    color: member.role === "Admin" ? "#C2410C" : "#92400E",
                  }}
                >
                  {member.role}
                </span>
              </div>
            ))}
          </div>

          {/* Invite area */}
          {!showInvite ? (
            <button
              className="btn btn-secondary"
              onClick={() => {
                setShowInvite(true);
                setInviteSent(false);
              }}
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Invite Member
            </button>
          ) : (
            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="email"
                  className="input"
                  placeholder="colleague@company.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                />
                <button
                  className="btn btn-primary shrink-0"
                  onClick={() => {
                    if (inviteEmail.trim()) {
                      setInviteSent(true);
                      setInviteEmail("");
                      setTimeout(() => {
                        setShowInvite(false);
                        setInviteSent(false);
                      }, 2000);
                    }
                  }}
                >
                  Send
                </button>
                <button
                  className="btn btn-ghost shrink-0"
                  onClick={() => {
                    setShowInvite(false);
                    setInviteEmail("");
                  }}
                >
                  Cancel
                </button>
              </div>
              {inviteSent && (
                <p className="text-xs text-sage font-medium">
                  Invite sent! They&#39;ll receive an email shortly.
                </p>
              )}
            </div>
          )}
        </section>

        {/* ━━━━ 5. Billing ━━━━ */}
        <section className="card space-y-5">
          <p className="mono-label text-ink-tertiary">Billing</p>

          <div className="flex items-baseline gap-3">
            <span className="headline text-2xl text-ink">{mockPlan.name}</span>
            <span className="text-sm text-ink-tertiary">{mockPlan.price}</span>
          </div>

          <p className="text-sm text-ink-secondary leading-relaxed">
            Unlimited products, up to 10,000 verdicts/mo, all check-in intervals, priority support.
          </p>

          <div className="flex flex-wrap gap-2">
            <button className="btn btn-secondary">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z"
                />
              </svg>
              Manage Billing
            </button>
            {mockPlan.isStarter && (
              <button className="btn btn-primary">Upgrade Plan</button>
            )}
          </div>
        </section>

        {/* ━━━━ 6. FliTide Verified ━━━━ */}
        <section className="card space-y-5">
          <div className="flex items-center gap-2">
            <p className="mono-label text-ink-tertiary">FliTide Verified</p>
            <svg
              className="w-4 h-4"
              style={{ color: mockVerified.eligible ? "#15803D" : "#A8A29E" }}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.49 4.49 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
                clipRule="evenodd"
              />
            </svg>
          </div>

          {mockVerified.eligible ? (
            <div className="space-y-4">
              <p className="text-sm text-ink-secondary leading-relaxed">
                Your products meet all the requirements for the FliTide Verified badge. Verified products get a trust mark visible to customers, signaling that real owners stand behind this purchase.
              </p>
              <button className="btn btn-primary">
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.49 4.49 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
                    clipRule="evenodd"
                  />
                </svg>
                Apply for Verified Badge
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-ink-secondary leading-relaxed">
                Your products aren&#39;t quite eligible for the Verified badge yet. Here&#39;s what&#39;s needed to qualify:
              </p>

              <div className="space-y-2.5">
                {/* Regret rate requirement */}
                <div className="flex items-start gap-3">
                  <div
                    className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor:
                        mockVerified.regretRate < 15
                          ? "rgba(21, 128, 61, 0.1)"
                          : "rgba(194, 65, 12, 0.1)",
                    }}
                  >
                    {mockVerified.regretRate < 15 ? (
                      <svg className="w-3 h-3 text-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-3 h-3 text-burn" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      Regret rate below 15%
                    </p>
                    <p className="text-xs text-ink-tertiary">
                      Currently at {mockVerified.regretRate}%
                    </p>
                  </div>
                </div>

                {/* Months active requirement */}
                <div className="flex items-start gap-3">
                  <div
                    className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor:
                        mockVerified.monthsActive >= 6
                          ? "rgba(21, 128, 61, 0.1)"
                          : "rgba(194, 65, 12, 0.1)",
                    }}
                  >
                    {mockVerified.monthsActive >= 6 ? (
                      <svg className="w-3 h-3 text-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-3 h-3 text-burn" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      Active for 6+ months
                    </p>
                    <p className="text-xs text-ink-tertiary">
                      {mockVerified.monthsActive} months so far
                    </p>
                  </div>
                </div>

                {/* Total verdicts requirement */}
                <div className="flex items-start gap-3">
                  <div
                    className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor:
                        mockVerified.totalVerdicts >= 50
                          ? "rgba(21, 128, 61, 0.1)"
                          : "rgba(194, 65, 12, 0.1)",
                    }}
                  >
                    {mockVerified.totalVerdicts >= 50 ? (
                      <svg className="w-3 h-3 text-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-3 h-3 text-burn" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      50+ total verdicts
                    </p>
                    <p className="text-xs text-ink-tertiary">
                      {mockVerified.totalVerdicts.toLocaleString()} verdicts collected
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-ink-faint leading-relaxed">
                Keep going. Once all three requirements are met, you&#39;ll be able to apply for the Verified badge from this page.
              </p>
            </div>
          )}
        </section>

        {/* Bottom spacer */}
        <div className="h-4" />
      </main>
    </div>
  );
}
