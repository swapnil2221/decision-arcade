"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Money", value: 72, fill: "#22c55e" },
  { name: "Time", value: 45, fill: "#3b82f6" },
  { name: "Energy", value: 58, fill: "#f59e0b" },
  { name: "Trust", value: 81, fill: "#a855f7" },
  { name: "Growth", value: 63, fill: "#f43f5e" },
];

export function ResultsPreview() {
  return (
    <section className="py-16 md:py-20" style={{ background: "var(--muted)" }}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div
              className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
              style={{ background: "rgba(232,164,39,0.12)", color: "var(--accent)" }}
            >
              After Your Simulation
            </div>
            <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ color: "var(--foreground)" }}>
              A Full Breakdown of Your Decision-Making
            </h2>
            <p className="text-base leading-relaxed mb-6" style={{ color: "var(--muted-foreground)" }}>
              When you finish a simulation, you get a detailed report analyzing not just what happened — but
              why. Your decision personality, strongest skills, blind spots, and a timeline of every
              choice you made.
            </p>

            <div className="space-y-3">
              {[
                { label: "Decision Personality", value: "Calculated Builder", color: "#a855f7" },
                { label: "Strongest Skill", value: "Stakeholder Trust", color: "#22c55e" },
                { label: "Blind Spot", value: "Time Allocation", color: "#ef4444" },
                { label: "Best Decision", value: "Negotiate a New Long-Term Contract", color: "#3b82f6" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 p-3 rounded-lg"
                  style={{ background: "var(--card)", border: "1px solid var(--border)" }}
                >
                  <div
                    className="w-1.5 h-full min-h-[24px] rounded-full flex-shrink-0 mt-0.5"
                    style={{ background: item.color }}
                  />
                  <div>
                    <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                      {item.label}
                    </div>
                    <div className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="rounded-2xl p-6"
            style={{ background: "var(--card)", border: "1px solid var(--border)" }}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-bold" style={{ color: "var(--foreground)" }}>
                Final Resource Scores
              </span>
              <span
                className="text-lg font-black"
                style={{ color: "#f59e0b" }}
              >
                68<span className="text-sm font-normal" style={{ color: "var(--muted-foreground)" }}>/100</span>
              </span>
            </div>
            <p className="text-xs mb-4" style={{ color: "var(--muted-foreground)" }}>
              Outcome: <strong style={{ color: "var(--foreground)" }}>Promising Contender</strong>
            </p>

            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={data} margin={{ top: 4, right: 0, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "var(--foreground)",
                  }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <rect key={index} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>

            <div className="grid grid-cols-3 gap-3 mt-4">
              {[
                { label: "Cash", value: "$31.5k" },
                { label: "Customers", value: "57" },
                { label: "Satisfaction", value: "74%" },
              ].map((m) => (
                <div key={m.label} className="text-center p-2 rounded-lg" style={{ background: "var(--muted)" }}>
                  <div className="text-sm font-bold" style={{ color: "var(--foreground)" }}>
                    {m.value}
                  </div>
                  <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
