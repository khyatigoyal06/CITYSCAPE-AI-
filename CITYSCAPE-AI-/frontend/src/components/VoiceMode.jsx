import { AnimatePresence, motion } from "framer-motion";
import { LoaderCircle, Mic, MicOff, Send, Waves } from "lucide-react";
import { useVoice } from "../hooks/useVoice";

const QUICK_CHIPS = ["Best route to office", "Any accidents nearby?", "Is it safe to ride?"];

function VoiceMode() {
  const {
    transcript,
    response,
    isListening,
    isLoading,
    error,
    startListening,
    stopListening,
    submitQuery,
    setTranscript,
  } = useVoice();

  async function onChipClick(chip) {
    setTranscript(chip);
    await submitQuery(chip);
  }

  async function onSubmit(event) {
    event.preventDefault();
    await submitQuery(transcript);
  }

  return (
    <div className="relative min-h-[calc(100vh-106px)] overflow-hidden rounded-[2.2rem] border border-white/10 bg-[#090f1f] p-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,212,255,0.20),transparent_35%),radial-gradient(circle_at_70%_80%,rgba(83,255,188,0.18),transparent_38%)]" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6 py-6 text-center sm:py-10">
        <p className="text-xs uppercase tracking-[0.4em] text-cyan-200">Voice Assistant Mode</p>
        <h1 className="text-3xl font-semibold text-white sm:text-4xl">Talk to CityScape AI</h1>

        <motion.div
          animate={{
            scale: isListening ? [1, 1.08, 1] : [1, 1.02, 1],
            boxShadow: isListening
              ? ["0 0 0 0 rgba(0,212,255,0.45)", "0 0 0 28px rgba(0,212,255,0)"]
              : ["0 0 0 0 rgba(0,212,255,0.12)", "0 0 0 10px rgba(0,212,255,0)"],
          }}
          transition={{ duration: 1.2, repeat: Infinity }}
          className="voice-orb flex h-48 w-48 items-center justify-center rounded-full sm:h-56 sm:w-56"
        >
          <Waves className="h-14 w-14 text-cyan-100" />
        </motion.div>

        <p className="text-sm text-slate-300">{isListening ? "Listening..." : "Tap the mic and ask your route question"}</p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {!isListening ? (
            <button
              type="button"
              onClick={startListening}
              disabled={isLoading}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 to-blue-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90 disabled:opacity-60"
            >
              <Mic className="h-4 w-4" />
              Start Listening
            </button>
          ) : (
            <button
              type="button"
              onClick={stopListening}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-400 to-red-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90"
            >
              <MicOff className="h-4 w-4" />
              Stop
            </button>
          )}
        </div>

        <form onSubmit={onSubmit} className="w-full rounded-2xl border border-white/10 bg-black/35 p-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              value={transcript}
              onChange={(event) => setTranscript(event.target.value)}
              placeholder="Should I leave for office now or wait?"
              className="w-full rounded-xl border border-white/10 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none focus:border-cyan-300/40"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-300 to-cyan-300 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90 disabled:opacity-60"
            >
              {isLoading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              Ask AI
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => onChipClick(chip)}
                className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100 transition hover:border-cyan-200/60"
              >
                {chip}
              </button>
            ))}
          </div>
        </form>

        <AnimatePresence mode="wait">
          {response ? (
            <motion.div
              key={response}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="w-full rounded-2xl border border-emerald-300/30 bg-emerald-300/10 p-5 text-left"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-emerald-200">CityScape AI Response</p>
              <p className="mt-2 text-sm leading-7 text-emerald-100">{response}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {error ? <p className="text-sm text-amber-200">{error}</p> : null}
      </div>
    </div>
  );
}

export default VoiceMode;
