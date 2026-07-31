"use client";
import { useState, useMemo, useEffect } from "react";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { simulations } from "@/lib/data/simulations";
import { futureCases, featuredFutureCases, roadmapCollections } from "@/lib/data/futureCases";
import { SimulationCard } from "@/components/simulations/SimulationCard";
import { FutureSimulationCard } from "@/components/simulations/FutureSimulationCard";
import { PreviewModal } from "@/components/simulations/PreviewModal";
import { FilterBar } from "@/components/simulations/FilterBar";
import { storage } from "@/lib/storage/index";
import type { FutureSimulation } from "@/lib/engine/types";

const PAGE_SIZE = 12;

function SimulationsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "";

  const [activeTab, setActiveTab] = useState<"available" | "coming-soon">("available");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedDifficulty, setSelectedDifficulty] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("");
  const [selectedCollection, setSelectedCollection] = useState("");
  const [unlockedIds, setUnlockedIds] = useState<Set<string>>(new Set(["coffee-brand"]));
  const [coffeeCompleted, setCoffeeCompleted] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [previewCase, setPreviewCase] = useState<FutureSimulation | null>(null);

  useEffect(() => {
    const ids = new Set(
      simulations.filter((sim) => storage.isUnlocked(sim.id)).map((sim) => sim.id)
    );
    setUnlockedIds(ids);
    setCoffeeCompleted(storage.hasCompletedSimulation("coffee-brand"));
  }, []);

  // Filter live sims
  const filteredLive = useMemo(() => {
    return simulations.filter((sim) => {
      if (
        search &&
        !sim.title.toLowerCase().includes(search.toLowerCase()) &&
        !sim.description.toLowerCase().includes(search.toLowerCase())
      )
        return false;
      if (selectedCategory && sim.category !== selectedCategory) return false;
      if (selectedDifficulty && sim.difficulty !== selectedDifficulty) return false;
      if (selectedDuration) {
        const mins = parseInt(sim.duration);
        if (selectedDuration === "Under 20 min" && mins >= 20) return false;
        if (selectedDuration === "20-30 min" && (mins < 20 || mins > 30)) return false;
        if (selectedDuration === "30+ min" && mins < 30) return false;
      }
      return true;
    });
  }, [search, selectedCategory, selectedDifficulty, selectedDuration]);

  // Filter coming-soon cases
  const filteredFuture = useMemo(() => {
    return futureCases.filter((c) => {
      if (
        search &&
        !c.title.toLowerCase().includes(search.toLowerCase()) &&
        !c.teaser.toLowerCase().includes(search.toLowerCase())
      )
        return false;
      if (selectedCategory && c.category !== selectedCategory) return false;
      if (selectedDifficulty && c.difficulty !== selectedDifficulty) return false;
      if (selectedCollection && c.roadmapCollection !== selectedCollection) return false;
      return true;
    });
  }, [search, selectedCategory, selectedDifficulty, selectedCollection]);

  const visibleFuture = filteredFuture.slice(0, visibleCount);
  const hasMore = visibleCount < filteredFuture.length;

  const tabStyle = (tab: "available" | "coming-soon"): React.CSSProperties => ({
    padding: "0.5rem 1.25rem",
    borderRadius: "0.5rem",
    fontSize: "0.875rem",
    fontWeight: 600,
    cursor: "pointer",
    border: "none",
    background: activeTab === tab ? "var(--accent)" : "var(--muted)",
    color: activeTab === tab ? "#fff" : "var(--muted-foreground)",
    transition: "background 0.15s",
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Page header */}
      <div className="mb-8">
        <h1
          className="text-4xl font-black mb-2"
          style={{ color: "var(--foreground)" }}
        >
          Simulation Library
        </h1>
        <p className="text-lg mb-4" style={{ color: "var(--muted-foreground)" }}>
          12 playable scenarios · 50 more in development
        </p>
        {!coffeeCompleted && (
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            Complete your first challenge to unlock the full arcade.{" "}
            <Link
              href="/simulate/coffee-brand"
              className="underline hover:opacity-70"
              style={{ color: "var(--accent)" }}
            >
              Start Coffee Brand Launch →
            </Link>
          </p>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 flex-wrap">
        <button style={tabStyle("available")} onClick={() => setActiveTab("available")}>
          Available (12)
        </button>
        <button
          style={tabStyle("coming-soon")}
          onClick={() => {
            setActiveTab("coming-soon");
            setVisibleCount(PAGE_SIZE);
          }}
        >
          Coming Soon (50)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar filters */}
        <div className="lg:col-span-1">
          <div
            className="rounded-xl p-5 sticky top-20"
            style={{ background: "var(--card)", border: "1px solid var(--border)" }}
          >
            <FilterBar
              search={search}
              onSearch={(v) => {
                setSearch(v);
                setVisibleCount(PAGE_SIZE);
              }}
              selectedCategory={selectedCategory}
              onCategory={(v) => {
                setSelectedCategory(v);
                setVisibleCount(PAGE_SIZE);
              }}
              selectedDifficulty={selectedDifficulty}
              onDifficulty={(v) => {
                setSelectedDifficulty(v);
                setVisibleCount(PAGE_SIZE);
              }}
              selectedDuration={selectedDuration}
              onDuration={(v) => {
                setSelectedDuration(v);
                setVisibleCount(PAGE_SIZE);
              }}
            />
            {/* Collection filter — coming soon tab only */}
            {activeTab === "coming-soon" && (
              <div
                className="mt-4 pt-4 border-t"
                style={{ borderColor: "var(--border)" }}
              >
                <div
                  className="text-xs font-semibold uppercase tracking-wide mb-2"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  Collection
                </div>
                <select
                  value={selectedCollection}
                  onChange={(e) => {
                    setSelectedCollection(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="w-full text-sm rounded-lg px-3 py-2 border-0 outline-none"
                  style={{ background: "var(--muted)", color: "var(--foreground)" }}
                >
                  <option value="">All Collections</option>
                  {roadmapCollections.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Main content */}
        <div className="lg:col-span-3 space-y-8">

          {/* ── AVAILABLE TAB ── */}
          {activeTab === "available" && (
            <>
              <p
                className="text-sm font-medium"
                style={{ color: "var(--muted-foreground)" }}
              >
                Showing {filteredLive.length} of {simulations.length} simulations
              </p>
              {filteredLive.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {filteredLive.map((sim) => (
                    <SimulationCard
                      key={sim.id}
                      simulation={sim}
                      unlocked={unlockedIds.has(sim.id)}
                    />
                  ))}
                </div>
              ) : (
                <div
                  className="rounded-xl p-10 text-center"
                  style={{ background: "var(--card)", border: "1px solid var(--border)" }}
                >
                  <div className="text-3xl mb-3">🔍</div>
                  <h3
                    className="font-bold mb-2"
                    style={{ color: "var(--foreground)" }}
                  >
                    No simulations found
                  </h3>
                  <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                    Try adjusting your filters.
                  </p>
                </div>
              )}
              {!coffeeCompleted && filteredLive.some((s) => s.id !== "coffee-brand") && (
                <div
                  className="rounded-xl p-5 flex items-start gap-3"
                  style={{
                    background: "var(--muted)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div className="text-xl mt-0.5">🔒</div>
                  <div>
                    <p
                      className="text-sm font-semibold mb-1"
                      style={{ color: "var(--foreground)" }}
                    >
                      11 simulations unlock after completing Coffee Brand
                    </p>
                    <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                      Finish "Launch a Coffee Brand" to unlock all scenarios.
                    </p>
                  </div>
                </div>
              )}
            </>
          )}

          {/* ── COMING SOON TAB ── */}
          {activeTab === "coming-soon" && (
            <>
              {/* Next Up section — only shown when no filters active */}
              {!search && !selectedCategory && !selectedDifficulty && !selectedCollection && (
                <div>
                  <h2
                    className="text-xl font-bold mb-1"
                    style={{ color: "var(--foreground)" }}
                  >
                    Next Up
                  </h2>
                  <p
                    className="text-sm mb-4"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    These cases are prioritised for development.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {featuredFutureCases.map((c) => (
                      <FutureSimulationCard
                        key={c.id}
                        case_={c}
                        onPreview={setPreviewCase}
                      />
                    ))}
                  </div>
                  <div
                    className="border-t mt-8 pt-8"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <h2
                      className="text-lg font-bold mb-4"
                      style={{ color: "var(--foreground)" }}
                    >
                      Full Roadmap ({futureCases.length} cases)
                    </h2>
                  </div>
                </div>
              )}

              {/* Count + grid */}
              <p
                className="text-sm font-medium"
                style={{ color: "var(--muted-foreground)" }}
              >
                Showing {Math.min(visibleCount, filteredFuture.length)} of{" "}
                {filteredFuture.length} upcoming cases
              </p>

              {filteredFuture.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {visibleFuture.map((c) => (
                      <FutureSimulationCard
                        key={c.id}
                        case_={c}
                        onPreview={setPreviewCase}
                      />
                    ))}
                  </div>
                  {hasMore && (
                    <div className="text-center pt-4">
                      <button
                        onClick={() =>
                          setVisibleCount((prev) => prev + PAGE_SIZE)
                        }
                        className="px-6 py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80"
                        style={{
                          background: "var(--muted)",
                          color: "var(--foreground)",
                        }}
                      >
                        Load More ({filteredFuture.length - visibleCount}{" "}
                        remaining)
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div
                  className="rounded-xl p-10 text-center"
                  style={{ background: "var(--card)", border: "1px solid var(--border)" }}
                >
                  <div className="text-3xl mb-3">🔍</div>
                  <h3
                    className="font-bold mb-2"
                    style={{ color: "var(--foreground)" }}
                  >
                    No cases found
                  </h3>
                  <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                    Try clearing your filters.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Preview modal */}
      {previewCase && (
        <PreviewModal
          case_={previewCase}
          onClose={() => setPreviewCase(null)}
        />
      )}
    </div>
  );
}

export default function SimulationsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="text-lg" style={{ color: "var(--muted-foreground)" }}>
            Loading simulations...
          </div>
        </div>
      }
    >
      <SimulationsContent />
    </Suspense>
  );
}
