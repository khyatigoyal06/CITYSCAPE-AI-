import { ArrowLeftRight, Clock3 } from "lucide-react";
import { useState } from "react";
import AlertFeed from "./AlertFeed";
import MapPanel from "./MapPanel";
import StatsBar from "./StatsBar";
import { getDecision } from "../services/api";
import { BENGALURU_PLACES } from "../data/bengaluruPlaces";

const ROUTE_PRESETS = [
  { label: "Koramangala to Whitefield", from: "Koramangala", to: "Whitefield" },
  { label: "HSR Layout to Indiranagar", from: "HSR Layout", to: "Indiranagar" },
  { label: "Jayanagar to Airport", from: "Jayanagar", to: "Kempegowda International Airport" },
  { label: "Electronic City to MG Road", from: "Electronic City", to: "MG Road" },
];

function getCurrentTimeValue() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function Dashboard() {
  const [routeInput, setRouteInput] = useState(() => ({
    user_location: "Koramangala",
    destination: "MG Road",
    time_of_day: getCurrentTimeValue(),
    transport_mode: "Car",
  }));
  const [decision, setDecision] = useState({
    primary_route: "Residency Road",
    time_saved: 12,
    confidence: 91,
    alert_summary: "Live corridor congestion detected near your route.",
    ai_reasoning: "Residency Road currently avoids the primary bottleneck and helps you beat expected rainfall.",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateField(event) {
    const { name, value } = event.target;
    setRouteInput((current) => ({ ...current, [name]: value }));
  }

  function applyPreset(from, to) {
    setRouteInput((current) => ({
      ...current,
      user_location: from,
      destination: to,
    }));
  }

  function swapLocations() {
    setRouteInput((current) => ({
      ...current,
      user_location: current.destination,
      destination: current.user_location,
    }));
  }

  function setCurrentTime() {
    setRouteInput((current) => ({
      ...current,
      time_of_day: getCurrentTimeValue(),
    }));
  }

  async function requestDecision(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await getDecision(routeInput);
      setDecision(data);
    } catch {
      setError("Live AI unavailable. Using hackathon-safe fallback decision.");
      setDecision({
        primary_route: "Residency Road",
        time_saved: 14,
        confidence: 91,
        alert_summary: `High congestion reported near ${routeInput.destination}; rain is expected.`,
        ai_reasoning: `Leave now using Residency Road from ${routeInput.user_location} to ${routeInput.destination} to avoid the queue and beat rainfall in 20 minutes.`,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      <section className="grid gap-5 xl:grid-cols-[1.45fr_0.95fr]">
        <div className="space-y-4">
          <MapPanel />

          <form onSubmit={requestDecision} className="rounded-[2rem] border border-white/10 bg-[#111a31d9] p-5 backdrop-blur-xl">
            <div className="mb-4 flex flex-wrap gap-2">
              {ROUTE_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyPreset(preset.from, preset.to)}
                  className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-xs text-slate-200 transition hover:border-cyan-300/35 hover:text-cyan-100"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              <label className="space-y-2">
                <span className="text-[11px] uppercase tracking-[0.24em] text-slate-300">From</span>
                <input
                  list="bengaluru-places"
                  name="user_location"
                  value={routeInput.user_location}
                  onChange={updateField}
                  className="w-full rounded-xl border border-white/10 bg-black/35 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/50"
                  required
                />
              </label>
              <label className="space-y-2">
                <span className="text-[11px] uppercase tracking-[0.24em] text-slate-300">To</span>
                <input
                  list="bengaluru-places"
                  name="destination"
                  value={routeInput.destination}
                  onChange={updateField}
                  className="w-full rounded-xl border border-white/10 bg-black/35 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/50"
                  required
                />
              </label>
              <label className="space-y-2">
                <span className="text-[11px] uppercase tracking-[0.24em] text-slate-300">Time</span>
                <input
                  type="time"
                  name="time_of_day"
                  value={routeInput.time_of_day}
                  onChange={updateField}
                  className="w-full rounded-xl border border-white/10 bg-black/35 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/50"
                  required
                />
              </label>
              <label className="space-y-2">
                <span className="text-[11px] uppercase tracking-[0.24em] text-slate-300">Mode</span>
                <select
                  name="transport_mode"
                  value={routeInput.transport_mode}
                  onChange={updateField}
                  className="w-full rounded-xl border border-white/10 bg-black/35 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/50"
                >
                  <option>Car</option>
                  <option>Bike</option>
                  <option>Metro</option>
                  <option>Bus</option>
                  <option>Walk</option>
                </select>
              </label>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={swapLocations}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3 py-1.5 text-xs text-slate-200 transition hover:border-cyan-300/35 hover:text-cyan-100"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" />
                Swap from/to
              </button>
              <button
                type="button"
                onClick={setCurrentTime}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3 py-1.5 text-xs text-slate-200 transition hover:border-cyan-300/35 hover:text-cyan-100"
              >
                <Clock3 className="h-3.5 w-3.5" />
                Set time to now
              </button>
            </div>

            <datalist id="bengaluru-places">
              {BENGALURU_PLACES.map((place) => (
                <option key={place} value={place} />
              ))}
            </datalist>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                disabled={loading}
                className="rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:opacity-90 disabled:opacity-60"
              >
                {loading ? "Computing..." : "Run AI Decision"}
              </button>

              <div className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 text-xs text-emerald-200">
                Route via {decision.primary_route} - {decision.time_saved} min saved - {decision.confidence}% confidence
              </div>
            </div>

            {error ? <p className="mt-3 text-sm text-amber-200">{error}</p> : null}
            <p className="mt-3 text-sm text-slate-300">{decision.alert_summary}</p>
            <p className="mt-2 text-sm text-slate-200">AI reasoning: {decision.ai_reasoning}</p>
          </form>
        </div>

        <AlertFeed />
      </section>

      <StatsBar />
    </div>
  );
}

export default Dashboard;
