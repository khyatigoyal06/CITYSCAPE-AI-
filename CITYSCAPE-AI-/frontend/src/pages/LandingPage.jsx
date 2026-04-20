import {
  ArrowRight,
  AudioLines,
  Gauge,
  MapPinned,
  Siren,
  Sparkles,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const problemPoints = [
  "Commuters lose time because route advice, traffic alerts, and city disruptions are scattered across disconnected systems.",
  "Residents with accessibility needs often face interfaces that are too dense, too small, or not voice-friendly enough during urgent moments.",
  "Incident reporting is slow to validate, which delays trustworthy public alerts and weakens coordination across the city.",
];

const highlights = [
  {
    title: "Smart mobility guidance",
    text: "AI-assisted routing helps commuters react to congestion before it becomes a bottleneck.",
    icon: Gauge,
  },
  {
    title: "Accessible city support",
    text: "Voice-first assistance makes urban information easier to access for more residents.",
    icon: AudioLines,
  },
  {
    title: "Community validation",
    text: "Realtime Firestore confirmations turn citizen reports into trusted live alerts.",
    icon: Users,
  },
];

const quickActions = [
  {
    title: "Command Center",
    text: "See route intelligence, map incidents, and recommendation confidence in one screen.",
    to: "/dashboard",
    icon: MapPinned,
    cta: "Open Dashboard",
  },
  {
    title: "Voice Mode",
    text: "Ask for city guidance hands-free with audio-first responses for accessibility.",
    to: "/voice-assistant",
    icon: AudioLines,
    cta: "Start Voice Assistant",
  },
  {
    title: "Community Contribute",
    text: "Report incidents, crowd-confirm events, and promote updates into live commuter alerts.",
    to: "/report-incident",
    icon: Siren,
    cta: "Report Incident",
  },
];

const citySignals = [
  { label: "Average time saved", value: "12-15 min" },
  { label: "Voice response speed", value: "< 1 sec" },
  { label: "Incident validation target", value: "3 confirmations" },
  { label: "Realtime feed mode", value: "Firestore + fallback" },
];

function LandingPage() {
  return (
    <div className="space-y-8">
      <section className="panel relative overflow-hidden p-8 sm:p-10">
        <div className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-cyanpulse/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-20 h-72 w-72 rounded-full bg-violetedge/25 blur-3xl" />

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyanpulse/30 bg-cyanpulse/10 px-4 py-2 text-sm text-cyanpulse">
              <Sparkles className="h-4 w-4" />
              Bengaluru-ready operational intelligence
            </div>
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.35em] text-cyanpulse">CityScape AI</p>
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
                One city cockpit for commuting, accessibility, and community safety
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                Move from scattered apps to coordinated decisions. CityScape AI combines route planning, voice assistance, and citizen incident verification so commuters and responders can act faster.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyanpulse to-violetedge px-6 py-4 text-base font-semibold text-slate-950 transition hover:opacity-90"
              >
                Launch Dashboard
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href="#quick-actions"
                className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-6 py-4 text-base font-medium text-white transition hover:border-cyanpulse/30 hover:text-cyanpulse"
              >
                Explore Features
              </a>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {citySignals.map((signal) => (
                <div key={signal.label} className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">{signal.label}</p>
                  <p className="mt-1 text-lg font-semibold text-white">{signal.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel animate-floatcard bg-gradient-to-br from-cyanpulse/10 via-white/5 to-violetedge/10 p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-cyanpulse">Realtime Platform Focus</p>
            <div className="mt-6 space-y-4">
              {highlights.map((item) => (
                <div key={item.title} className="rounded-3xl border border-white/10 bg-black/35 p-5">
                  <item.icon className="h-7 w-7 text-cyanpulse" />
                  <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="quick-actions" className="panel p-8 sm:p-10">
        <p className="text-sm uppercase tracking-[0.35em] text-cyanpulse">Quick Actions</p>
        <h2 className="mt-4 text-3xl font-semibold text-white">Start with the mode you need right now</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {quickActions.map((action) => (
            <article key={action.title} className="rounded-3xl border border-white/10 bg-black/35 p-6">
              <action.icon className="h-6 w-6 text-cyanpulse" />
              <h3 className="mt-4 text-xl font-semibold text-white">{action.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{action.text}</p>
              <Link
                to={action.to}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-cyanpulse/35 bg-cyanpulse/10 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:bg-cyanpulse/20"
              >
                {action.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="panel p-8 sm:p-10">
        <p className="text-sm uppercase tracking-[0.35em] text-cyanpulse">Problem It Solves</p>
        <h2 className="mt-4 text-3xl font-semibold text-white">Why cities need this platform</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {problemPoints.map((point) => (
            <article key={point} className="rounded-3xl border border-white/10 bg-black/30 p-6 text-sm leading-7 text-slate-300">
              {point}
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="panel p-8 sm:p-10">
        <p className="text-sm uppercase tracking-[0.35em] text-cyanpulse">About</p>
        <h2 className="mt-4 text-3xl font-semibold text-white">Hackathon-ready smart city system</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-black/30 p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Team Name</p>
            <p className="mt-3 text-2xl font-semibold text-white">team dodushman</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-black/30 p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Project Name</p>
            <p className="mt-3 text-2xl font-semibold text-white">CityScape AI</p>
          </div>
          <div className="rounded-3xl border border-emerald-400/30 bg-emerald-400/10 p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-300">UN SDG Alignment</p>
            <p className="mt-3 text-2xl font-semibold text-white">SDG 11 - Sustainable Cities</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
