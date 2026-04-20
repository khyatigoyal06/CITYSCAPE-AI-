import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip } from "recharts";
import { CITY_CONTEXT, TRAFFIC_TREND } from "../data/demoData";

function useAnimatedNumber(target, duration = 1500) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const startTime = performance.now();
    let frameId = 0;

    function animate(timestamp) {
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setValue(Math.floor(target * progress));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    }

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [target, duration]);

  return value;
}

function StatChip({ label, value, tone }) {
  return (
    <div className={`rounded-2xl border px-4 py-3 ${tone}`}>
      <p className="text-[11px] uppercase tracking-[0.24em] text-slate-300">{label}</p>
      <p className="mt-2 text-xl font-semibold text-white">{value}</p>
    </div>
  );
}

function StatsBar() {
  const { trafficIndex, activeUsers, reportsToday, aiResponseSeconds } = CITY_CONTEXT.stats;

  const traffic = useAnimatedNumber(trafficIndex);
  const users = useAnimatedNumber(activeUsers);
  const reports = useAnimatedNumber(reportsToday);

  const stats = useMemo(
    () => [
      {
        label: "Traffic Index",
        value: `${traffic}/100 HIGH`,
        tone: "border-amber-400/30 bg-amber-400/10",
      },
      {
        label: "Active Users",
        value: users,
        tone: "border-cyan-400/30 bg-cyan-400/10",
      },
      {
        label: "Reports Today",
        value: reports,
        tone: "border-red-400/30 bg-red-400/10",
      },
      {
        label: "AI Response",
        value: `${aiResponseSeconds}s`,
        tone: "border-emerald-400/30 bg-emerald-400/10",
      },
    ],
    [traffic, users, reports, aiResponseSeconds],
  );

  return (
    <section className="rounded-[2rem] border border-white/10 bg-[#10172cd9] p-4 backdrop-blur-xl">
      <div className="grid gap-3 lg:grid-cols-[1fr_280px]">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <StatChip key={item.label} label={item.label} value={item.value} tone={item.tone} />
          ))}
        </motion.div>
        <div className="rounded-2xl border border-cyan-400/20 bg-black/40 p-3">
          <p className="text-[11px] uppercase tracking-[0.24em] text-cyan-200">Traffic trend</p>
          <div className="mt-2 h-24 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TRAFFIC_TREND}>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0a0f1e",
                    border: "1px solid rgba(0, 212, 255, 0.25)",
                    borderRadius: "12px",
                    color: "#d1f7ff",
                  }}
                />
                <Area type="monotone" dataKey="traffic" stroke="#00D4FF" fill="rgba(0,212,255,0.20)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StatsBar;
