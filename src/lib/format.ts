import type { ReactNode } from "react";
import { isValidElement } from "react";

/** Safe search over table cells (avoids JSON.stringify on React elements). */
export function matchesSearch(row: (string | number | ReactNode)[], query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return row.some((cell) => cellText(cell).includes(q));
}

function cellText(cell: string | number | ReactNode): string {
  if (cell == null || typeof cell === "boolean") return "";
  if (typeof cell === "string" || typeof cell === "number") return String(cell).toLowerCase();
  if (isValidElement(cell)) {
    const children = (cell.props as { children?: ReactNode }).children;
    if (typeof children === "string" || typeof children === "number") {
      return String(children).toLowerCase();
    }
    if (Array.isArray(children)) {
      return children.map((c) => cellText(c)).join(" ");
    }
    return cellText(children);
  }
  return "";
}

export function formatCurrency(amount: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function cnStatus(status: string) {
  const map: Record<string, string> = {
    available: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    reserved: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
    booked: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
    maintenance: "bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300",
    out_of_service: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
    confirmed: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
    active: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    completed: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
    cancelled: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
    pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
    paid: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    refunded: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300",
    failed: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
    approved: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    rejected: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
  };
  return map[status] ?? "bg-slate-100 text-slate-700";
}
