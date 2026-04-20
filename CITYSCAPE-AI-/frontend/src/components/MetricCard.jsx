function MetricCard({ label, value, detail, accent = "cyan" }) {
  const accentClasses =
    accent === "purple"
      ? "border-violetedge/30 bg-violetedge/10"
      : "border-cyanpulse/30 bg-cyanpulse/10";

  return (
    <article className={`panel p-5 ${accentClasses}`}>
      <p className="text-sm uppercase tracking-[0.28em] text-slate-400">{label}</p>
      <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
      <p className="mt-2 text-sm text-slate-300">{detail}</p>
    </article>
  );
}

export default MetricCard;
