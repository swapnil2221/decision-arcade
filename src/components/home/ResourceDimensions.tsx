const dimensions = [
  {
    name: "Money",
    color: "#22c55e",
    bg: "rgba(34,197,94,0.08)",
    icon: "💰",
    description:
      "Your financial health — cash reserves, margins, burn rate. Every decision has a cost, explicit or hidden.",
    example: "Accepting a supplier price increase depletes Money but preserves product quality.",
  },
  {
    name: "Time",
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.08)",
    icon: "⏱️",
    description:
      "How much bandwidth you have. Overstretched founders make poor decisions. Time is your most non-renewable resource.",
    example: "Running sampling events costs significant Time even when they work.",
  },
  {
    name: "Energy",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.08)",
    icon: "⚡",
    description:
      "Your team's and your own capacity to execute. Low Energy causes mistakes, delays, and missed opportunities.",
    example: "Launching in NYC drains Energy faster than Austin — the market is relentless.",
  },
  {
    name: "Trust",
    color: "#a855f7",
    bg: "rgba(168,85,247,0.08)",
    icon: "🤝",
    description:
      "Credibility with customers, suppliers, and partners. Easy to destroy, slow to build. Protects you in crises.",
    example: "Shrinkflation crushes Trust even if the business case is defensible.",
  },
  {
    name: "Growth",
    color: "#f43f5e",
    bg: "rgba(244,63,94,0.08)",
    icon: "📈",
    description:
      "Momentum, market position, and trajectory. High Growth can mask other weaknesses — until it can't.",
    example: "An influencer campaign spikes Growth fast, but risks operational overload.",
  },
];

export function ResourceDimensions() {
  return (
    <section className="py-16 md:py-20" style={{ background: "var(--muted)" }}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ color: "var(--foreground)" }}>
            The 5 Dimensions of Every Decision
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "var(--muted-foreground)" }}>
            Every choice you make affects five core resources. Optimize one and you often sacrifice another. Real decisions work the same way.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {dimensions.map((d) => (
            <div
              key={d.name}
              className="rounded-xl p-5"
              style={{ background: d.bg, border: `1px solid ${d.color}30` }}
            >
              <div className="text-2xl mb-3">{d.icon}</div>
              <h3 className="font-bold mb-2" style={{ color: d.color }}>
                {d.name}
              </h3>
              <p className="text-xs leading-relaxed mb-3" style={{ color: "var(--muted-foreground)" }}>
                {d.description}
              </p>
              <div
                className="text-xs p-2 rounded-lg italic"
                style={{ background: "var(--card)", color: "var(--muted-foreground)", border: `1px solid ${d.color}20` }}
              >
                {d.example}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
