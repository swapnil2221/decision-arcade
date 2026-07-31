import Link from "next/link";
import { getForms } from "@/lib/forms";
import { FormButton } from "@/components/FormButton";
import { CheckCircle, Users, MessageSquare, BarChart2, BookOpen, Clock } from "lucide-react";

export default function ForEducatorsPage() {
  const forms = getForms();

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-16">
      {/* Hero */}
      <div className="text-center space-y-4">
        <div
          className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2"
          style={{ background: "rgba(232,164,39,0.12)", color: "var(--accent)" }}
        >
          For Educators
        </div>
        <h1 className="text-4xl font-black" style={{ color: "var(--foreground)" }}>
          Bring Decision-Making Into the Classroom
        </h1>
        <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
          Short, intensive simulations designed for instructor-led discussion. 8 to 12 minutes per challenge in Quick Challenge mode — short enough to complete in a single class period, rich enough to fuel a meaningful debrief.
        </p>
        <FormButton
          url={forms.educatorForm}
          className="inline-block px-8 py-4 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
          style={{ background: "var(--accent)" }}
        >
          Apply for Educator Access
        </FormButton>
      </div>

      {/* What it is */}
      <div className="space-y-6">
        <h2 className="text-2xl font-black" style={{ color: "var(--foreground)" }}>
          What Decision Arcade Is For
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            "Business strategy and entrepreneurship courses",
            "Leadership and management development programs",
            "Employability and career-readiness workshops",
            "Team dynamics and negotiation training",
            "Finance and resource management classes",
            "Personal decision-making and life skills programs",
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
          How It Works in a Classroom
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: "1",
              icon: <BookOpen className="w-5 h-5" />,
              title: "Students complete a simulation",
              desc: "Each student runs the same scenario independently — Quick Challenge mode takes 8 to 12 minutes. No setup required. Works on any device with a browser.",
            },
            {
              step: "2",
              icon: <Users className="w-5 h-5" />,
              title: "Share results",
              desc: "Students share their outcome, score, and decision personality with the class. Each person's path through the same scenario differs — that's the point.",
            },
            {
              step: "3",
              icon: <MessageSquare className="w-5 h-5" />,
              title: "Instructor facilitates discussion",
              desc: "Use the result differences to drive discussion: Why did some students finish with more cash? How did trust decisions affect the outcome? What would you do differently?",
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
              desc: "8 to 12 minutes per simulation. Timed. Designed for structured workshop environments.",
              available: true,
            },
            {
              icon: <BarChart2 className="w-5 h-5" />,
              label: "Decision Personality Profiles",
              desc: "Every student gets a unique decision style label — Fast-Moving Gambler, Cautious Protector, Long-Term Strategist, and more. Great discussion starters.",
              available: true,
            },
            {
              icon: <MessageSquare className="w-5 h-5" />,
              label: "Reflection Prompts",
              desc: "Structured debrief questions to guide post-simulation discussion. Coming soon — the current report provides natural starting points.",
              available: false,
            },
            {
              icon: <Users className="w-5 h-5" />,
              label: "Cohort Dashboard",
              desc: "See aggregate results across your class — outcome distribution, average scores, most common decision paths. This feature is in development and requires account creation.",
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
                    In Development
                  </span>
                )}
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Classroom dashboard note */}
      <div
        className="rounded-xl p-6 space-y-3"
        style={{ background: "var(--muted)", border: "1px solid var(--border)" }}
      >
        <h3 className="font-bold" style={{ color: "var(--foreground)" }}>
          Classroom Dashboard — In Development
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
          A cohort dashboard that shows aggregate class results — outcome distributions, average scores, and decision path comparisons — is planned but not yet available. It requires a central backend with account creation. We are actively evaluating options and expect to pilot this with early educator partners. Apply below to be notified when it becomes available.
        </p>
        <p className="text-sm font-medium" style={{ color: "var(--accent)" }}>
          Expected: Q1 2027 (subject to change)
        </p>
      </div>

      {/* Educational disclaimer */}
      <div
        className="rounded-xl p-6 space-y-2"
        style={{ background: "rgba(232,164,39,0.06)", border: "1px solid rgba(232,164,39,0.2)" }}
      >
        <h3 className="font-bold text-sm" style={{ color: "var(--foreground)" }}>
          Educational Note
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
          Decision Arcade simulations are simplified educational scenarios. Scores and outcomes are not qualifications, certifications, or predictors of real-world performance. They are tools for reflection and structured discussion. See our{" "}
          <Link href="/educational-disclaimer" className="underline hover:opacity-70">
            Educational Disclaimer
          </Link>{" "}
          for full details.
        </p>
      </div>

      {/* Apply CTA */}
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-black" style={{ color: "var(--foreground)" }}>
          Ready to Use Decision Arcade With Your Students?
        </h2>
        <p className="text-base" style={{ color: "var(--muted-foreground)" }}>
          We are running an educator pilot program. Apply to get early access, educator resources, and a direct line to the team.
        </p>
        <FormButton
          url={forms.educatorForm}
          className="inline-block px-8 py-4 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
          style={{ background: "var(--accent)" }}
        >
          Apply for Educator Pilot
        </FormButton>
        <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
          Free during the beta period (through October 31, 2026). No payment required.
        </p>
      </div>
    </div>
  );
}
