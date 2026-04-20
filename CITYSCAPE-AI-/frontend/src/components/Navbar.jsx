import { Clock3, RadioTower } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import WeatherWidget from "./WeatherWidget";

const modeLinks = [
  { to: "/dashboard", label: "Commuter" },
  { to: "/voice-assistant", label: "Voice" },
  { to: "/report-incident", label: "Contribute" },
];

function Navbar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0F1E]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 xl:flex-row xl:items-center xl:justify-between xl:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/40 bg-cyan-300/10 shadow-[0_0_30px_rgba(0,212,255,0.3)]">
            <RadioTower className="h-5 w-5 text-cyan-200" />
          </div>
          <div>
            <NavLink to="/" className="text-lg font-semibold text-white sm:text-xl">
              <span className="bg-gradient-to-r from-cyan-200 to-emerald-200 bg-clip-text text-transparent">CityScape AI</span>
            </NavLink>
            <p className="text-xs text-slate-400">Real-time urban decision assistant</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-200 sm:text-sm">
            <Clock3 className="h-4 w-4 text-cyan-200" />
            {time.toLocaleTimeString()}
          </div>

          <nav className="flex items-center gap-2 rounded-full border border-white/10 bg-black/25 p-1">
            {modeLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  [
                    "rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] transition sm:text-sm",
                    isActive
                      ? "bg-cyan-300/20 text-cyan-100 shadow-[0_0_24px_rgba(0,212,255,0.35)]"
                      : "text-slate-300 hover:text-white",
                  ].join(" ")
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <WeatherWidget />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
