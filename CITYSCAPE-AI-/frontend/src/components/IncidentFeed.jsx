import { AlertTriangle } from "lucide-react";
import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../lib/firebase";

function IncidentFeed() {
  const [incidents, setIncidents] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!db) {
      setError("Connect Firebase config to stream live incidents.");
      return undefined;
    }

    const incidentsQuery = query(
      collection(db, "incidents"),
      orderBy("createdAt", "desc"),
    );

    const unsubscribe = onSnapshot(
      incidentsQuery,
      (snapshot) => {
        setIncidents(
          snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })).slice(0, 5),
        );
      },
      () => {
        setError("Unable to sync with Firestore right now.");
      },
    );

    return unsubscribe;
  }, []);

  return (
    <section className="panel p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-cyanpulse">Live Feed</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Realtime incidents</h3>
        </div>
        <AlertTriangle className="h-8 w-8 text-violetedge" />
      </div>

      {error ? (
        <p className="mt-6 rounded-2xl border border-violetedge/30 bg-violetedge/10 p-4 text-sm text-slate-200">
          {error}
        </p>
      ) : null}

      <div className="mt-6 space-y-4">
        {incidents.length > 0 ? (
          incidents.map((incident) => (
            <article
              key={incident.id}
              className="rounded-2xl border border-white/10 bg-black/40 p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-base font-medium text-white">
                    {incident.title || "Untitled incident"}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    {incident.location || "Unknown location"}
                  </p>
                </div>
                <span className="rounded-full border border-cyanpulse/30 bg-cyanpulse/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-cyanpulse">
                  {incident.severity || "medium"}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-300">
                {incident.description || "No description provided."}
              </p>
            </article>
          ))
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 p-6 text-sm text-slate-400">
            No live incidents yet. Add one from the Report Incident page to see Firestore updates here.
          </div>
        )}
      </div>
    </section>
  );
}

export default IncidentFeed;
