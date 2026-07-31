import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCash(n: number): string {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}k`;
  return `$${n.toLocaleString()}`;
}

export function difficultyColor(d: string): string {
  return d === "Easy"
    ? "bg-green-100 text-green-700"
    : d === "Medium"
    ? "bg-amber-100 text-amber-700"
    : "bg-red-100 text-red-700";
}

export function resourceColor(resource: string): string {
  const colors: Record<string, string> = {
    money: "#22c55e",
    time: "#3b82f6",
    energy: "#f59e0b",
    trust: "#a855f7",
    growth: "#f43f5e",
  };
  return colors[resource] ?? "#6b7280";
}

export function formatDelta(delta: number): string {
  if (delta > 0) return `+${delta}`;
  return `${delta}`;
}
