import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 space-y-10">
      <div>
        <h1 className="text-4xl font-black mb-2" style={{ color: "var(--foreground)" }}>
          Privacy Policy
        </h1>
        <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
          Last updated: July 31, 2026
        </p>
        <div
          className="mt-4 rounded-xl p-4 text-sm"
          style={{ background: "rgba(232,164,39,0.08)", border: "1px solid rgba(232,164,39,0.2)", color: "var(--muted-foreground)" }}
        >
          This document is a placeholder and has not been formally reviewed by legal counsel. It describes how the application currently works, not a legally binding privacy commitment.
        </div>
      </div>

      {[
        {
          title: "What We Collect",
          content: `Decision Arcade stores your simulation results and in-progress saves locally in your browser's localStorage. This includes your scores, decisions made during simulations, decision personality labels, and completion timestamps.

This data never leaves your device. It is not sent to any server, database, or third-party service.`,
        },
        {
          title: "What We Do Not Collect",
          content: `We do not collect:
- Your name, email address, or any personally identifiable information
- Passwords or account credentials (there are no accounts)
- Payment information (there is no payment)
- IP addresses or location data (no server-side logging)
- Cookies (beyond what your browser may handle for standard web functionality)
- Any analytics data unless explicitly noted`,
        },
        {
          title: "localStorage — Your Data, Your Control",
          content: `All simulation data is stored in your browser's localStorage under the key prefix "da:v1". You can clear this data at any time by clearing your browser's local storage, or by clearing site data in your browser settings.

If you use multiple browsers or devices, your data does not sync between them. Each browser maintains its own independent copy.`,
        },
        {
          title: "External Forms",
          content: `If you use an external form (for educator access, team access, or beta feedback), that form is operated by a third-party service (such as Typeform or Google Forms). Those services have their own privacy policies. We do not control how they handle your data. We will only collect what you voluntarily submit through those forms.`,
        },
        {
          title: "Analytics",
          content: `During the beta period, analytics are limited to console logging in development mode only. No analytics data is collected from users. If we introduce analytics tools in the future (such as Vercel Web Analytics), we will update this policy and provide clear notice.`,
        },
        {
          title: "Children",
          content: `Decision Arcade is not directed at children under 13. We do not knowingly collect any information from children.`,
        },
        {
          title: "Changes to This Policy",
          content: `We may update this policy as the product evolves. The "last updated" date at the top of this page reflects when it was last revised.`,
        },
        {
          title: "Contact",
          content: `This is a beta product. If you have questions about privacy, you can reach out through the feedback form linked in the footer.`,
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
        <Link href="/beta-terms" className="underline hover:opacity-70" style={{ color: "var(--accent)" }}>Beta Terms</Link>
        <Link href="/educational-disclaimer" className="underline hover:opacity-70" style={{ color: "var(--accent)" }}>Educational Disclaimer</Link>
      </div>
    </div>
  );
}
