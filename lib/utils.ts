import { randomBytes } from "crypto";

export function generateToken(): string {
  return randomBytes(24).toString("base64url");
}

export function getMonthsAgo(purchaseDate: Date): number {
  const now = new Date();
  return (
    (now.getFullYear() - purchaseDate.getFullYear()) * 12 +
    (now.getMonth() - purchaseDate.getMonth())
  );
}

export function intervalToMonths(interval: string): number {
  switch (interval) {
    case "3mo":
      return 3;
    case "6mo":
      return 6;
    case "12mo":
      return 12;
    default:
      return 3;
  }
}

export function addMonths(date: Date, months: number): Date {
  const result = new Date(date);
  result.setMonth(result.getMonth() + months);
  return result;
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function timeAgo(date: Date | string): string {
  const now = new Date();
  const then = new Date(date);
  const diffMs = now.getTime() - then.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 30) return `${diffDays}d ago`;
  return formatDate(date);
}

export function getFirstName(fullName: string): string {
  return fullName.split(" ")[0];
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function calculateRegretRate(
  verdicts: { would_buy_again: boolean }[]
): number {
  if (verdicts.length === 0) return 0;
  const regrets = verdicts.filter((v) => !v.would_buy_again).length;
  return Math.round((regrets / verdicts.length) * 100);
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
