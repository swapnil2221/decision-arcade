import Link from "next/link";
import { Zap } from "lucide-react";

export function Footer() {
  return (
    <footer
      className="border-t mt-16"
      style={{ borderColor: "var(--border)", background: "var(--card)" }}
    >
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-3" style={{ color: "var(--foreground)" }}>
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "var(--accent)" }}>
                <Zap className="w-3.5 h-3.5 text-white" />
              </div>
              Decision Arcade
            </Link>
            <p className="text-sm leading-relaxed max-w-xs mb-3" style={{ color: "var(--muted-foreground)" }}>
              Interactive simulations that build real decision-making skills. No lectures. No theory.
              Just real-world scenarios and their consequences.
            </p>
            <p className="text-xs leading-relaxed max-w-xs" style={{ color: "var(--muted-foreground)" }}>
              Decision Arcade is currently a free educational beta. Features and future pricing may change after October 31, 2026.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3" style={{ color: "var(--foreground)" }}>
              Simulations
            </h4>
            <ul className="space-y-2">
              {[
                { href: "/simulate/coffee-brand", label: "Coffee Brand Launch" },
                { href: "/simulations", label: "All Simulations" },
                { href: "/simulations?category=Business", label: "Business" },
                { href: "/simulations?category=Career", label: "Career" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:opacity-70 transition-opacity"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3" style={{ color: "var(--foreground)" }}>
              Use
            </h4>
            <ul className="space-y-2">
              {[
                { href: "/for-educators", label: "For Educators" },
                { href: "/for-teams", label: "For Teams" },
                { href: "/how-it-works", label: "How It Works" },
                { href: "/about", label: "About" },
                { href: "/results", label: "My Results" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:opacity-70 transition-opacity"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="font-semibold text-sm mt-5 mb-3" style={{ color: "var(--foreground)" }}>
              Legal
            </h4>
            <ul className="space-y-2">
              {[
                { href: "/privacy", label: "Privacy" },
                { href: "/terms", label: "Terms" },
                { href: "/beta-terms", label: "Beta Terms" },
                { href: "/educational-disclaimer", label: "Educational Disclaimer" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:opacity-70 transition-opacity"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="border-t pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
            © {new Date().getFullYear()} Decision Arcade. Built for learning.
          </p>
          <p className="text-xs max-w-lg" style={{ color: "var(--muted-foreground)" }}>
            Decision Arcade is a simulation tool for educational purposes. All scenarios, outcomes,
            and financial figures are fictional and designed to illustrate business principles.
            Results do not represent real-world guarantees.
          </p>
        </div>
      </div>
    </footer>
  );
}
