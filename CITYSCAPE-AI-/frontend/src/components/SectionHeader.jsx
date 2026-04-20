function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="space-y-2">
      <p className="text-sm uppercase tracking-[0.35em] text-cyanpulse">{eyebrow}</p>
      <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      <p className="max-w-3xl text-slate-400">{description}</p>
    </div>
  );
}

export default SectionHeader;
