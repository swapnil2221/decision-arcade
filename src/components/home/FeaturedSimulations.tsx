import { simulations } from "@/lib/data/simulations";
import { SimulationCard } from "@/components/simulations/SimulationCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FeaturedSimulations() {
  const featured = simulations.slice(0, 6);

  return (
    <section className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-black mb-2" style={{ color: "var(--foreground)" }}>
              Simulations
            </h2>
            <p className="text-base" style={{ color: "var(--muted-foreground)" }}>
              Real scenarios. Real trade-offs. No hand-holding.
            </p>
          </div>
          <Link
            href="/simulations"
            className="hidden sm:flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-70"
            style={{ color: "var(--accent)" }}
          >
            View all 12
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((sim, i) => (
            <SimulationCard key={sim.id} simulation={sim} featured={i === 0} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/simulations"
            className="inline-flex items-center gap-1.5 text-sm font-semibold"
            style={{ color: "var(--accent)" }}
          >
            View all 12 simulations
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
