"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Zap } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const navLinks = [
  { href: "/simulations", label: "Simulations" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/results", label: "My Results" },
  { href: "/about", label: "About" },
];

function HeaderCTA() {
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("da:v1:results");
      if (raw) {
        const results = JSON.parse(raw) as Array<{ simulationId: string }>;
        setCompleted(results.some((r) => r.simulationId === "coffee-brand"));
      }
    } catch {
      // ignore
    }
  }, []);

  if (completed) {
    return (
      <Link
        href="/simulations"
        className="px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
        style={{ background: "var(--muted)", color: "var(--foreground)", border: "1px solid var(--border)" }}
      >
        Explore
      </Link>
    );
  }

  return (
    <Link
      href="/simulate/coffee-brand"
      className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-90"
      style={{ background: "var(--accent)" }}
    >
      Start Challenge
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="sticky top-0 z-50">
      {/* Beta banner */}
      <div
        className="w-full text-center py-1.5 px-4 text-xs font-medium"
        style={{ background: "var(--accent)", color: "#fff" }}
      >
        Free Public Beta — Explore all simulations free through October 31, 2026.
      </div>

      <header
        style={{ background: "var(--card)", borderBottom: "1px solid var(--border)" }}
      >
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-xl"
            style={{ color: "var(--foreground)" }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "var(--accent)" }}
            >
              <Zap className="w-4 h-4 text-white" />
            </div>
            Decision Arcade
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-opacity hover:opacity-70"
                style={{
                  color:
                    pathname === link.href || pathname.startsWith(link.href + "/")
                      ? "var(--accent)"
                      : "var(--muted-foreground)",
                }}
              >
                {link.label}
              </Link>
            ))}
            <ThemeToggle />
            <HeaderCTA />
          </nav>

          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded-lg"
              style={{ color: "var(--foreground)" }}
              aria-label="Toggle menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div
            className="md:hidden border-t px-4 py-4 flex flex-col gap-1"
            style={{ background: "var(--card)", borderColor: "var(--border)" }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2 px-3 rounded-lg text-sm font-medium"
                style={{
                  color:
                    pathname === link.href ? "var(--accent)" : "var(--foreground)",
                  background:
                    pathname === link.href ? "var(--muted)" : "transparent",
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/simulations"
              onClick={() => setOpen(false)}
              className="mt-2 py-2 px-3 rounded-lg text-sm font-semibold text-white text-center"
              style={{ background: "var(--accent)" }}
            >
              Play Now
            </Link>
          </div>
        )}
      </header>
    </div>
  );
}
