import Link from "next/link";

export default function BetaTermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 space-y-10">
      <div>
        <h1 className="text-4xl font-black mb-2" style={{ color: "var(--foreground)" }}>
          Beta Terms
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
          title: "Beta Period",
          content: `The Decision Arcade public beta runs from July 31, 2026 to October 31, 2026. During this period, all simulations are free to access. There is no payment required for any feature.`,
        },
        {
          title: "Free Access — No Payment",
          content: `Access to Decision Arcade during the beta period is entirely free. We do not collect payment information. There is no subscription, no trial period, and no auto-renewal. If a paid model is introduced after the beta, it will be communicated clearly in advance.`,
        },
        {
          title: "Features May Change During Beta",
          content: `Decision Arcade is under active development. Features may be added, changed, or removed at any time during the beta period without notice. Some features shown as "coming soon" or "in development" may not be available by the end of the beta period.`,
        },
        {
          title: "No Guaranteed Continuation",
          content: `Access to Decision Arcade is not guaranteed after October 31, 2026. We may extend the beta, transition to a paid model, or restructure the product. We make no commitment to any specific availability, pricing, or feature set after the beta ends.`,
        },
        {
          title: "User Data During Beta",
          content: `All simulation data is stored locally in your browser's localStorage. It is not backed up to any server. If you clear your browser data, your results will be lost. We make no guarantee of data persistence during or after the beta period.`,
        },
        {
          title: "Feedback and Improvement",
          content: `Feedback submitted through external forms may be used to improve the product. Feedback is reviewed anonymously — we do not link feedback responses to individual simulation results. We may quote general feedback themes publicly without attribution.`,
        },
        {
          title: "Acceptance",
          content: `By using Decision Arcade during the beta period, you accept these beta terms, the general Terms of Use, and the Privacy Policy.`,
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
        <Link href="/terms" className="underline hover:opacity-70" style={{ color: "var(--accent)" }}>Terms of Use</Link>
        <Link href="/privacy" className="underline hover:opacity-70" style={{ color: "var(--accent)" }}>Privacy Policy</Link>
        <Link href="/educational-disclaimer" className="underline hover:opacity-70" style={{ color: "var(--accent)" }}>Educational Disclaimer</Link>
      </div>
    </div>
  );
}
