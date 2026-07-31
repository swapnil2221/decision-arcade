import { getForms } from "@/lib/forms";
import { FormButton } from "@/components/FormButton";
import { CheckCircle, Users, BarChart2, Clock, Zap, Target } from "lucide-react";

export default function ForTeamsPage() {
  const forms = getForms();

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-16">
      {/* Hero */}
      <div className="text-center space-y-4">
        <div
          className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2"
          style={{ background: "rgba(232,164,39,0.12)", color: "var(--accent)" }}
        >
          For Teams
        </div>
        <h1 className="text-4xl font-black" style={{ color: "var(--foreground)" }}>
          Make Better Decisions Under Pressure
        </h1>
        <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
          Time-pressured simulations for leadership development, management training, and team workshops. Each scenario runs in 8 to 12 minutes and produces a rich debrief report — without a facilitator in the loop.
        </p>
        <FormButton
          url={forms.teamForm}
          className="inline-block px-8 py-4 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
          style={{ background: "var(--accent)" }}
        >
          Apply for Team Access
        </FormButton>
      </div>

      {/* Use cases */}
      <div className="space-y-6">
        <h2 className="text-2xl font-black" style={{ color: "var(--foreground)" }}>
          Where Teams Use Decision Arcade
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            "Leadership development programs for managers and senior ICs",
            "Management training workshops and offsites",
            "Decision-making sessions for cross-functional teams",
            "Onboarding programs for new hires in business roles",
            "Team retrospectives exploring how decisions get made",
            "High-potential cohort programs and accelerators",
          ].map((item) => (
            <div key={item} className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "var(--accent)" }} />
              <span className="text-sm leading-relaxed" style={{ color: "var(--foreground)" }}>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div className="space-y-6">
        <h2 className="text-2xl font-black" style={{ color: "var(--foreground)" }}>
          How a Workshop Runs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: "1",
              icon: <Zap className="w-5 h-5" />,
              title: "Teams run simulations",
              desc: "Each participant runs the same scenario independently in Quick Challenge mode — 8 to 12 minutes. Works on any device. No accounts required during the beta.",
            },
            {
              step: "2",
              icon: <BarChart2 className="w-5 h-5" />,
              title: "Compare results",
              desc: "Participants share their outcomes, scores, and decision personalities with the group. Differences in results drive the conversation — the same scenario, different choices, different outcomes.",
            },
            {
              step: "3",
              icon: <Users className="w-5 h-5" />,
              title: "Facilitated debrief",
              desc: "A facilitator (or the team itself) explores the differences. Why did some people prioritize cash? What drove the trust decisions? What trade-offs were hardest to make?",
            },
          ].map((s) => (
            <div
              key={s.step}
              className="rounded-xl p-6 space-y-3"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-white"
                style={{ background: "var(--accent)" }}
              >
                {s.icon}
              </div>
              <h3 className="font-bold" style={{ color: "var(--foreground)" }}>{s.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Feature grid */}
      <div className="space-y-6">
        <h2 className="text-2xl font-black" style={{ color: "var(--foreground)" }}>
          Features
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              icon: <Clock className="w-5 h-5" />,
              label: "Quick Challenge Mode",
              desc: "Timed format — 8 to 12 minutes. Simulates real decision pressure. Designed for structured group settings.",
              available: true,
            },
            {
              icon: <Target className="w-5 h-5" />,
              label: "Decision Style Analysis",
              desc: "Every participant gets a Decision Personality label and a full debrief report. Fast-Moving Gambler vs. Cautious Protector conversations reveal how a team actually thinks.",
              available: true,
            },
            {
              icon: <Zap className="w-5 h-5" />,
              label: "Workshop Format",
              desc: "Each simulation is self-contained and runs in 8 to 12 minutes. No pre-reading, no setup, no accounts required (during beta).",
              available: true,
            },
            {
              icon: <BarChart2 className="w-5 h-5" />,
              label: "Custom Scenarios",
              desc: "Scenarios tailored to your industry, team context, or specific decision challenges. Currently on the roadmap — not yet available.",
              available: false,
            },
          ].map((f) => (
            <div
              key={f.label}
              className="rounded-xl p-5 space-y-2"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                opacity: f.available ? 1 : 0.7,
              }}
            >
              <div className="flex items-center gap-2">
                <div style={{ color: f.available ? "var(--accent)" : "var(--muted-foreground)" }}>
                  {f.icon}
                </div>
                <span className="font-semibold text-sm" style={{ color: "var(--foreground)" }}>
                  {f.label}
                </span>
                {!f.available && (
                  <span
                    className="text-xs px-2 py-0.5 rounded-full ml-auto"
                    style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
                  >
                    On Roadmap
                  </span>
                )}
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Custom scenarios roadmap note */}
      <div
        className="rounded-xl p-6 space-y-3"
        style={{ background: "var(--muted)", border: "1px solid var(--border)" }}
      >
        <h3 className="font-bold" style={{ color: "var(--foreground)" }}>
          Custom Scenarios — On the Roadmap
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
          We plan to offer custom simulation scenarios tailored to specific industries, company contexts, and team challenges. This is not currently available. If you have a specific use case in mind, let us know when you apply — we are gathering input to prioritize what to build next.
        </p>
        <p className="text-sm font-medium" style={{ color: "var(--accent)" }}>
          Gathering interest — no confirmed timeline yet.
        </p>
      </div>

      {/* No pricing note */}
      <div
        className="rounded-xl p-6"
        style={{ background: "rgba(232,164,39,0.06)", border: "1px solid rgba(232,164,39,0.2)" }}
      >
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
          Decision Arcade is free during the public beta (through October 31, 2026). No payment is collected. Features and future availability may change after the beta period.
        </p>
      </div>

      {/* Apply CTA */}
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-black" style={{ color: "var(--foreground)" }}>
          Bring Decision Arcade to Your Team
        </h2>
        <p className="text-base" style={{ color: "var(--muted-foreground)" }}>
          We are running a team pilot program. Apply to get early access, workshop materials, and input into what we build next.
        </p>
        <FormButton
          url={forms.teamForm}
          className="inline-block px-8 py-4 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
          style={{ background: "var(--accent)" }}
        >
          Apply for Team Pilot
        </FormButton>
        <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
          Free during the beta period. No payment required.
        </p>
      </div>
    </div>
  );
}
