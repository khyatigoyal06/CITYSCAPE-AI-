import { Camera, LoaderCircle, LocateFixed } from "lucide-react";
import { useState } from "react";
import { BENGALURU_PLACES } from "../data/bengaluruPlaces";

const CATEGORY_OPTIONS = ["Traffic Jam", "Accident", "Waterlogging", "Road Closure", "Other"];

function ReportForm({ onSubmitReport }) {
  const [form, setForm] = useState({
    type: ["Traffic Jam"],
    location: "",
    severity: "medium",
    description: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  function toggleCategory(category) {
    setForm((current) => {
      const exists = current.type.includes(category);
      if (exists) {
        return { ...current, type: current.type.filter((item) => item !== category) };
      }

      return { ...current, type: [...current.type, category] };
    });
  }

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function detectLocation() {
    if (!navigator.geolocation) {
      setStatus("Location access is not available in this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setForm((current) => ({ ...current, location: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}` }));
      },
      () => {
        setStatus("Could not detect location. Type it manually.");
      },
    );
  }

  async function onSubmit(event) {
    event.preventDefault();

    if (!form.type.length || !form.location) {
      setStatus("Choose at least one category and enter a location.");
      return;
    }

    setSubmitting(true);
    setStatus("Validating report...");

    await new Promise((resolve) => {
      setTimeout(resolve, 1500);
    });

    await onSubmitReport({
      type: form.type.join(", "),
      location: form.location,
      severity: form.severity,
      description: form.description || "No extra details provided.",
    });

    setStatus("Report received. Awaiting 2 more confirmations to go live.");
    setSubmitting(false);
    setForm({
      type: ["Traffic Jam"],
      location: "",
      severity: "medium",
      description: "",
    });
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[2rem] border border-white/10 bg-[#121a32d9] p-5">
      <h2 className="text-xl font-semibold text-white">Report a City Incident</h2>

      <div className="mt-5 space-y-4">
        <div>
          <p className="text-sm text-slate-300">Category</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {CATEGORY_OPTIONS.map((option) => {
              const selected = form.type.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleCategory(option)}
                  className={[
                    "rounded-full border px-3 py-1.5 text-xs transition",
                    selected
                      ? "border-cyan-300/50 bg-cyan-300/15 text-cyan-100"
                      : "border-white/15 bg-black/30 text-slate-300 hover:border-white/35",
                  ].join(" ")}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <label className="block">
          <span className="text-sm text-slate-300">Location</span>
          <div className="mt-2 flex gap-2">
            <input
              list="bengaluru-places"
              name="location"
              value={form.location}
              onChange={updateField}
              placeholder="Type location or auto-detect"
              className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/40"
            />
            <button
              type="button"
              onClick={detectLocation}
              className="inline-flex items-center gap-1 rounded-xl border border-white/20 bg-black/40 px-3 text-xs text-slate-200"
            >
              <LocateFixed className="h-4 w-4" />
              GPS
            </button>
          </div>
          <datalist id="bengaluru-places">
            {BENGALURU_PLACES.map((place) => (
              <option key={place} value={place} />
            ))}
          </datalist>
        </label>

        <fieldset>
          <legend className="text-sm text-slate-300">Severity</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {["low", "medium", "high"].map((severity) => (
              <label key={severity} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3 py-1.5 text-xs text-slate-200">
                <input
                  type="radio"
                  name="severity"
                  value={severity}
                  checked={form.severity === severity}
                  onChange={updateField}
                />
                {severity}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="block">
          <span className="text-sm text-slate-300">Description</span>
          <textarea
            name="description"
            value={form.description}
            onChange={updateField}
            placeholder="Optional details"
            className="mt-2 min-h-28 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/40"
          />
        </label>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-4 py-2 text-xs text-slate-200"
        >
          <Camera className="h-4 w-4" />
          Add Photo (demo UI)
        </button>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-400 to-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90 disabled:opacity-65"
      >
        {submitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
        Submit Report
      </button>

      {status ? <p className="mt-3 text-sm text-slate-300">{status}</p> : null}
    </form>
  );
}

export default ReportForm;
