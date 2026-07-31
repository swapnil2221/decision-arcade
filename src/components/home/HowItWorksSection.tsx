import { Target, GitBranch, BarChart2 } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Target,
    title: "Choose Your Scenario",
    description:
      "Pick from 12 real-world simulations spanning business, career, leadership, finance, and more. Each scenario drops you into a specific, high-stakes situation with real constraints.",
    color: "#E8A427",
  },
  {
    number: "02",
    icon: GitBranch,
    title: "Make Real Decisions",
    description:
      "Face a series of difficult choices — each with genuine trade-offs. There are no obvious right answers. Your decisions affect money, time, energy, trust, and growth in real time.",
    color: "#3b82f6",
  },
  {
    number: "03",
    icon: BarChart2,
    title: "See the Consequences",
    description:
      "Watch your decisions compound over time. Earlier choices affect later options. Some consequences are immediate; others surface weeks later. A full report analyzes your decision-making style.",
    color: "#22c55e",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ color: "var(--foreground)" }}>
            How It Works
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "var(--muted-foreground)" }}>
            No lectures. No theory. Just real scenarios and real consequences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative">
                <div
                  className="text-6xl font-black opacity-10 absolute -top-2 -left-2 select-none"
                  style={{ color: step.color }}
                >
                  {step.number}
                </div>
                <div
                  className="relative rounded-2xl p-6"
                  style={{ background: "var(--card)", border: "1px solid var(--border)" }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${step.color}18` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: step.color }} />
                  </div>
                  <h3
                    className="text-lg font-bold mb-3"
                    style={{ color: "var(--foreground)" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
