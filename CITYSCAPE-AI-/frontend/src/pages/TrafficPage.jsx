import { ArrowRight, CarFront, Radar, Route } from "lucide-react";
import SectionHeader from "../components/SectionHeader";

const corridors = [
  { name: "Central Loop", density: "High", eta: "+8 min", action: "Reroute buses" },
  { name: "Harbor Express", density: "Moderate", eta: "+3 min", action: "Monitor merge points" },
  { name: "Old Town Axis", density: "Low", eta: "On time", action: "Maintain pattern" },
];

function TrafficPage() {
  return (
    <div className="space-y-8">
      <section className="panel p-8">
        <SectionHeader
          eyebrow="Traffic Intelligence"
          title="Realtime corridor snapshots for dispatch and planning"
          description="Use the traffic board to understand flow pressure, response delays, and suggested AI interventions before congestion spreads."
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <article className="rounded-3xl border border-cyanpulse/30 bg-cyanpulse/10 p-6">
            <Radar className="h-8 w-8 text-cyanpulse" />
            <p className="mt-4 text-sm uppercase tracking-[0.25em] text-slate-300">Detection radius</p>
            <p className="mt-2 text-3xl font-semibold text-white">12 sectors</p>
          </article>
          <article className="rounded-3xl border border-violetedge/30 bg-violetedge/10 p-6">
            <Route className="h-8 w-8 text-violetedge" />
            <p className="mt-4 text-sm uppercase tracking-[0.25em] text-slate-300">Adaptive routes</p>
            <p className="mt-2 text-3xl font-semibold text-white">9 live</p>
          </article>
          <article className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <CarFront className="h-8 w-8 text-cyanpulse" />
            <p className="mt-4 text-sm uppercase tracking-[0.25em] text-slate-300">Peak load</p>
            <p className="mt-2 text-3xl font-semibold text-white">1.7x</p>
          </article>
        </div>
      </section>

      <section className="panel p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyanpulse">Corridors</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">Priority segments</h3>
          </div>
          <span className="rounded-full border border-cyanpulse/30 bg-cyanpulse/10 px-4 py-2 text-sm text-cyanpulse">
            Auto refresh ready
          </span>
        </div>

        <div className="mt-6 space-y-4">
          {corridors.map((corridor) => (
            <article
              key={corridor.name}
              className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-black/35 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-lg font-semibold text-white">{corridor.name}</p>
                <p className="mt-1 text-sm text-slate-400">Density: {corridor.density}</p>
              </div>
              <div className="flex items-center gap-5 text-sm text-slate-300">
                <span>{corridor.eta}</span>
                <span className="inline-flex items-center gap-2 rounded-full border border-violetedge/30 bg-violetedge/10 px-3 py-2 text-violetedge">
                  {corridor.action}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default TrafficPage;
