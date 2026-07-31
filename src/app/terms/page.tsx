import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 space-y-10">
      <div>
        <h1 className="text-4xl font-black mb-2" style={{ color: "var(--foreground)" }}>
          Terms of Use
        </h1>
        <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
          Last updated: July 31, 2026
        </p>
        <div
          className="mt-4 rounded-xl p-4 text-sm"
          style={{ background: "rgba(232,164,39,0.08)", border: "1px solid rgba(232,164,39,0.2)", color: "var(--muted-foreground)" }}
        >
          This document is a placeholder and has not been formally reviewed by legal counsel.
        </div>
      </div>

      {[
        {
          title: "Free Educational Beta",
          content: `Decision Arcade is currently a free public beta. No payment is collected for access to any simulation or feature. Access may change after the beta period ends on October 31, 2026.`,
        },
        {
          title: "Educational Purpose Only",
          content: `All simulations are educational scenarios designed for learning, reflection, and discussion. They are not:

- Financial advice
- Legal advice
- Career guidance or counselling
- Medical or psychological advice
- Professional assessments of any kind

The decisions, outcomes, and scores within simulations are fictional and simplified for educational purposes. They do not represent real-world guarantees or predictions.`,
        },
        {
          title: "Scores Are Not Qualifications",
          content: `Simulation scores, outcomes, and decision personality labels are not qualifications, certifications, credentials, or assessments of your real-world abilities. They should not be used to evaluate candidates in hiring, promotions, or any other professional context.`,
        },
        {
          title: "Results Are Based on Simulated Choices",
          content: `All simulation results — scores, outcomes, personality labels, and analysis — are generated entirely from the choices made within the simulation. They reflect patterns in simulated decisions, not real-world performance or psychological traits.`,
        },
        {
          title: "Features May Change",
          content: `As a beta product, features, simulations, pricing models, and availability may change after October 31, 2026. We make no guarantee that any specific feature will remain available after the beta period.`,
        },
        {
          title: "User Responsibility",
          content: `By using Decision Arcade, you agree to use it for educational and personal development purposes only. You are responsible for how you interpret and apply simulation results in your own life or work.`,
        },
        {
          title: "Intellectual Property",
          content: `The simulations, content, and software comprising Decision Arcade are the intellectual property of the creators. You may not reproduce, distribute, or create derivative works from the content without permission.`,
        },
        {
          title: "No Warranties",
          content: `Decision Arcade is provided "as is" without warranty of any kind, express or implied. We do not guarantee that the application will be error-free, continuously available, or fit for any particular purpose.`,
        },
      ].map((section) => (
        <div key={section.title} className="space-y-3">
          <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>
            {section.title}
          </h2>
          <div className="space-y-3">
            {section.content.split("\n").filter(Boolean).map((para, i) => (
              <p key={i} className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                {para}
              </p>
            ))}
          </div>
        </div>
      ))}

      <div className="flex gap-4 text-sm flex-wrap">
        <Link href="/privacy" className="underline hover:opacity-70" style={{ color: "var(--accent)" }}>Privacy Policy</Link>
        <Link href="/beta-terms" className="underline hover:opacity-70" style={{ color: "var(--accent)" }}>Beta Terms</Link>
        <Link href="/educational-disclaimer" className="underline hover:opacity-70" style={{ color: "var(--accent)" }}>Educational Disclaimer</Link>
      </div>
    </div>
  );
}
