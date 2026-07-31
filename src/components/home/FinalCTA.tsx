import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div
          className="rounded-3xl p-10 md:p-16"
          style={{
            background: "linear-gradient(135deg, rgba(232,164,39,0.12), rgba(59,130,246,0.08))",
            border: "1px solid var(--border)",
          }}
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ background: "var(--accent)" }}
          >
            <Zap className="w-8 h-8 text-white" />
          </div>

          <h2
            className="text-3xl md:text-5xl font-black mb-4 leading-tight"
            style={{ color: "var(--foreground)" }}
          >
            Ready to make your first{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #E8A427, #C4851A)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              tough call?
            </span>
          </h2>

          <p
            className="text-lg leading-relaxed mb-8 max-w-xl mx-auto"
            style={{ color: "var(--muted-foreground)" }}
          >
            The Coffee Brand Launch simulation takes 35 minutes and teaches more about business decision-making
            than most semester-long courses. No signup required.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/simulate/coffee-brand"
              className="flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white transition-opacity hover:opacity-90 text-lg"
              style={{ background: "var(--accent)" }}
            >
              Start the Coffee Simulation
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/simulations"
              className="flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-opacity hover:opacity-80 text-lg"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                color: "var(--foreground)",
              }}
            >
              Browse All Scenarios
            </Link>
          </div>

          <p className="mt-6 text-sm" style={{ color: "var(--muted-foreground)" }}>
            Free. No account. Your results stay on your device.
          </p>
        </div>
      </div>
    </section>
  );
}
