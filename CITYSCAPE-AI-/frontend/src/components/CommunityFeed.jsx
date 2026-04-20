import { motion } from "framer-motion";
import { BellRing, Check, Clock3 } from "lucide-react";

function relativeTime(report) {
  if (report.minutesAgo != null) {
    return `${report.minutesAgo} min ago`;
  }

  const ts = report.timestamp?.toDate ? report.timestamp.toDate() : null;
  if (!ts) {
    return "just now";
  }

  const delta = Math.max(1, Math.floor((Date.now() - ts.getTime()) / 60000));
  return `${delta} min ago`;
}

function badgeClass(status) {
  if (status === "validated") {
    return "border-emerald-300/35 bg-emerald-300/10 text-emerald-200";
  }

  if (status === "resolved") {
    return "border-slate-300/30 bg-slate-300/10 text-slate-200";
  }

  return "border-amber-300/35 bg-amber-300/10 text-amber-100";
}

function CommunityFeed({ reports, stats, loading, onConfirm }) {
  return (
    <section className="rounded-[2rem] border border-white/10 bg-[#121a32d9] p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-red-300">Live Feed</p>
          <h2 className="mt-2 text-xl font-semibold text-white">{stats.todayCount} reports today</h2>
        </div>
        <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">
          {loading ? "Syncing" : "Realtime"}
        </span>
      </div>

      <div className="mt-4 space-y-3">
        {reports.map((report, index) => {
          const status = (report.status || "pending").toLowerCase();
          const isPending = status === "pending";
          const label = status === "validated" ? "VALIDATED" : status === "resolved" ? "RESOLVED" : "PENDING";

          return (
            <motion.article
              key={report.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/35 p-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">
                    {report.type} - {report.location}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{relativeTime(report)}</p>
                </div>
                <span className={`inline-flex w-fit items-center gap-1 rounded-full border px-2 py-1 text-[11px] ${badgeClass(status)}`}>
                  <Clock3 className="h-3 w-3" />
                  {label}
                  {isPending ? ` ${Math.min(report.votes || 1, 3)}/3` : ""}
                </span>
              </div>

              {status === "validated" ? (
                <p className="mt-3 inline-flex items-center gap-1 text-sm text-emerald-200">
                  <BellRing className="h-4 w-4" />
                  Alerted {report.alerted || Math.floor(90 + Math.random() * 900)} commuters
                </p>
              ) : null}

              {isPending ? (
                <button
                  type="button"
                  onClick={() => onConfirm(report.id)}
                  className="mt-3 inline-flex items-center gap-1 rounded-full border border-cyan-300/40 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100"
                >
                  <Check className="h-3.5 w-3.5" />
                  Confirm
                </button>
              ) : null}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export default CommunityFeed;
