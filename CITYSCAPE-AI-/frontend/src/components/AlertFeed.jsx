import { motion } from "framer-motion";
import { AlertTriangle, CircleAlert, Info, Sparkles } from "lucide-react";
import { LIVE_ALERTS } from "../data/demoData";

function styleByType(type) {
  if (type === "CRITICAL") {
    return {
      accent: "bg-red-500",
      border: "border-red-500/30",
      chip: "bg-red-500/15 text-red-200 border-red-500/30",
      button: "from-red-400 to-red-500 text-slate-950",
      icon: AlertTriangle,
    };
  }

  if (type === "MODERATE") {
    return {
      accent: "bg-amber-400",
      border: "border-amber-400/35",
      chip: "bg-amber-400/15 text-amber-100 border-amber-400/30",
      button: "from-amber-300 to-amber-500 text-slate-950",
      icon: CircleAlert,
    };
  }

  return {
    accent: "bg-cyan-400",
    border: "border-cyan-400/35",
    chip: "bg-cyan-400/15 text-cyan-100 border-cyan-400/30",
    button: "from-cyan-300 to-cyan-500 text-slate-950",
    icon: Info,
  };
}

function AlertFeed() {
  return (
    <section className="space-y-4 rounded-[2rem] border border-white/10 bg-[#111a31d9] p-5 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-amber-300">Smart Alert Feed</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">AI Decisions in Real Time</h2>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">
          <Sparkles className="h-3.5 w-3.5" />
          Live
        </span>
      </div>

      <div className="space-y-3">
        {LIVE_ALERTS.map((alert, index) => {
          const styles = styleByType(alert.type);
          const Icon = styles.icon;

          return (
            <motion.article
              key={alert.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: index * 0.12 }}
              className={`relative overflow-hidden rounded-2xl border ${styles.border} bg-black/35 p-4`}
            >
              <span className={`absolute left-0 top-0 h-full w-1 ${styles.accent}`} />
              <div className="ml-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-white">[{alert.type}] {alert.title}</p>
                    <p className="mt-1 text-xs text-slate-400">{alert.location} - {alert.minutesAgo} min ago</p>
                  </div>
                  <div className={`rounded-full border px-2 py-1 text-xs ${styles.chip}`}>{alert.confidence}%</div>
                </div>

                <p className="mt-3 text-sm font-medium text-slate-100">
                  <Icon className="mr-2 inline h-4 w-4" />
                  AI Decision: {alert.decision}
                  {alert.timeSaved ? ` - Saves ${alert.timeSaved} min` : ""}
                </p>

                <button
                  type="button"
                  className={`mt-3 inline-flex rounded-full bg-gradient-to-r ${styles.button} px-4 py-2 text-xs font-semibold transition hover:opacity-90`}
                >
                  {alert.action}
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export default AlertFeed;
