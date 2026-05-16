export function StatsStrip() {
  const stats = [
    { value: "₹2,400Cr+", label: "assets tracked" },
    { value: "50k+", label: "active investors" },
    { value: "120+", label: "exchanges & brokers" },
    { value: "4.9★", label: "average rating" },
  ];
  return (
    <section className="border-y border-subtle bg-elev/50">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-5 py-10 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="text-3xl font-semibold mono-num gradient-text">{s.value}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
