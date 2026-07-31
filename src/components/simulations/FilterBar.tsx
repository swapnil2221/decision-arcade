"use client";
import type { Category, Difficulty } from "@/lib/engine/types";

const categories: Category[] = [
  "Business",
  "Career",
  "Leadership",
  "Finance",
  "Negotiation",
  "Personal Life",
  "Crisis Management",
  "Creator Economy",
];

const difficulties: Difficulty[] = ["Easy", "Medium", "Hard"];
const durations = ["Under 20 min", "20-30 min", "30+ min"];

interface Props {
  search: string;
  onSearch: (val: string) => void;
  selectedCategory: string;
  onCategory: (val: string) => void;
  selectedDifficulty: string;
  onDifficulty: (val: string) => void;
  selectedDuration: string;
  onDuration: (val: string) => void;
}

export function FilterBar({
  search,
  onSearch,
  selectedCategory,
  onCategory,
  selectedDifficulty,
  onDifficulty,
  selectedDuration,
  onDuration,
}: Props) {
  const chipStyle = (active: boolean) => ({
    background: active ? "var(--accent)" : "var(--muted)",
    color: active ? "#fff" : "var(--muted-foreground)",
    border: "none",
    cursor: "pointer",
  });

  return (
    <div className="space-y-4">
      {/* Search */}
      <input
        type="text"
        placeholder="Search simulations..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        className="w-full px-4 py-3 rounded-xl text-sm outline-none"
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          color: "var(--foreground)",
        }}
      />

      {/* Category filter */}
      <div>
        <div
          className="text-xs font-semibold uppercase tracking-wide mb-2"
          style={{ color: "var(--muted-foreground)" }}
        >
          Category
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onCategory("")}
            className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
            style={chipStyle(selectedCategory === "")}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => onCategory(selectedCategory === c ? "" : c)}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
              style={chipStyle(selectedCategory === c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Difficulty filter */}
      <div>
        <div
          className="text-xs font-semibold uppercase tracking-wide mb-2"
          style={{ color: "var(--muted-foreground)" }}
        >
          Difficulty
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onDifficulty("")}
            className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
            style={chipStyle(selectedDifficulty === "")}
          >
            All
          </button>
          {difficulties.map((d) => (
            <button
              key={d}
              onClick={() => onDifficulty(selectedDifficulty === d ? "" : d)}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
              style={chipStyle(selectedDifficulty === d)}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Duration filter */}
      <div>
        <div
          className="text-xs font-semibold uppercase tracking-wide mb-2"
          style={{ color: "var(--muted-foreground)" }}
        >
          Duration
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onDuration("")}
            className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
            style={chipStyle(selectedDuration === "")}
          >
            Any
          </button>
          {durations.map((d) => (
            <button
              key={d}
              onClick={() => onDuration(selectedDuration === d ? "" : d)}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
              style={chipStyle(selectedDuration === d)}
            >
              {d}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
