import { Siren, TriangleAlert } from "lucide-react";
import { useEffect, useState } from "react";
import { collection, limit, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../lib/firebase";

const fallbackAlerts = [
  {
    id: "fallback-1",
    title: "Signal congestion building near CBD Corridor",
    location: "CBD corridor",
    severity: "high",
    description: "Peak slowdown detected. AI suggests shifting to Church Street feeder roads.",
  },
  {
    id: "fallback-2",
    title: "Rain impact near Koramangala",
    location: "Inner Ring Road",
    severity: "medium",
    description: "Waterlogging risk may add 6 to 9 minutes across the next 20 minutes.",
  },
  {
    id: "fallback-3",
    title: "Metro interchange crowding",
    location: "Trinity station",
    severity: "low",
    description: "Footfall is elevated but moving. Multimodal transfer remains viable.",
  },
];

function TrafficAlertFeed() {
  const [alerts, setAlerts] = useState(fallbackAlerts);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    if (!db) {
      return undefined;
    }

    const alertsQuery = query(
      collection(db, "incidents"),
      orderBy("timestamp", "desc"),
      limit(8),
    );

    const unsubscribe = onSnapshot(
      alertsQuery,
      (snapshot) => {
        const docs = snapshot.docs
          .map((doc) => ({ id: doc.id, ...doc.data() }))
          .filter((incident) => incident.isLive)
          .slice(0, 5);

        if (docs.length > 0) {
          setAlerts(docs);
          setIsLive(true);
        } else {
          setIsLive(false);
        }
      },
      () => {
        setIsLive(false);
      },
    );

    return unsubscribe;
  }, []);

  return (
    <aside className="panel h-full p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-cyanpulse">Live Traffic Alerts</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Streaming city conditions</h3>
        </div>
        <div className="rounded-2xl border border-violetedge/30 bg-violetedge/10 p-3">
          <Siren className="h-6 w-6 text-violetedge" />
        </div>
      </div>

      <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-cyanpulse/30 bg-cyanpulse/10 px-4 py-2 text-sm text-cyanpulse">
        <span className="h-2.5 w-2.5 rounded-full bg-cyanpulse animate-pulsebadge" />
        {isLive ? "Realtime Firestore feed connected" : "Showing smart sample alerts"}
      </div>

      <div className="mt-6 space-y-4">
        {alerts.map((alert) => (
          <article key={alert.id} className="rounded-3xl border border-white/10 bg-black/35 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-white">
                  {alert.type || alert.title || "Traffic update"}
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  {alert.location || "City-wide monitoring"}
                </p>
              </div>
              <span className="rounded-full border border-cyanpulse/30 bg-cyanpulse/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyanpulse">
                {alert.severity || "active"}
              </span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              {alert.description || "Realtime traffic changes are being monitored."}
            </p>
            {typeof alert.confirmations === "number" ? (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs uppercase tracking-[0.22em] text-slate-300">
                <TriangleAlert className="h-4 w-4 text-violetedge" />
                {alert.confirmations} confirmations
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </aside>
  );
}

export default TrafficAlertFeed;
