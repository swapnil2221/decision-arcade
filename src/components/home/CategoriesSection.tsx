import Link from "next/link";

const categories = [
  { name: "Business", emoji: "🏪", count: 2 },
  { name: "Career", emoji: "💼", count: 3 },
  { name: "Leadership", emoji: "🧭", count: 2 },
  { name: "Finance", emoji: "📈", count: 1 },
  { name: "Negotiation", emoji: "🤝", count: 1 },
  { name: "Personal Life", emoji: "🌱", count: 1 },
  { name: "Crisis Management", emoji: "🚨", count: 1 },
  { name: "Creator Economy", emoji: "🎬", count: 1 },
];

export function CategoriesSection() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ color: "var(--foreground)" }}>
            Explore by Category
          </h2>
          <p className="text-base" style={{ color: "var(--muted-foreground)" }}>
            Every domain. Every scenario type. Simulations for wherever you are in your career.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={`/simulations?category=${encodeURIComponent(cat.name)}`}
              className="flex items-center gap-3 p-4 rounded-xl transition-all hover:shadow-sm group"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
              }}
            >
              <span className="text-2xl">{cat.emoji}</span>
              <div>
                <div
                  className="text-sm font-semibold group-hover:text-[var(--accent)] transition-colors"
                  style={{ color: "var(--foreground)" }}
                >
                  {cat.name}
                </div>
                <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                  {cat.count} scenario{cat.count !== 1 ? "s" : ""}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
