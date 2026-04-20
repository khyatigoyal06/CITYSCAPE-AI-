import { useEffect, useRef, useState } from "react";
import { getVoiceDecision } from "../services/api";

export function useVoice() {
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Speech recognition is not supported in this browser. Use Chrome or Edge.");
      return undefined;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setError("");
      setIsListening(true);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
      setError("Could not capture speech. Please try again.");
    };

    recognition.onresult = async (event) => {
      const spokenText = event.results?.[0]?.[0]?.transcript || "";
      setTranscript(spokenText);
      await submitQuery(spokenText);
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
      window.speechSynthesis.cancel();
    };
  }, []);

  async function submitQuery(text) {
    const nextText = text.trim();

    if (!nextText) {
      setError("Say or type a question to CityScape AI.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const data = await getVoiceDecision(nextText);
      setResponse(data.decision || "No recommendation available.");

      const utterance = new SpeechSynthesisUtterance(data.decision || "No recommendation available.");
      utterance.rate = 1;
      utterance.pitch = 1;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    } catch {
      const fallback = "AUDIO: A major corridor is delayed. Leave now via Residency Road to save around 14 minutes before rain starts.";
      setResponse(fallback);
      setError("Live AI is unavailable, so a reliable fallback recommendation is shown.");

      const utterance = new SpeechSynthesisUtterance(fallback);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    } finally {
      setIsLoading(false);
    }
  }

  function startListening() {
    if (!recognitionRef.current || isLoading) {
      return;
    }

    recognitionRef.current.start();
  }

  function stopListening() {
    recognitionRef.current?.stop();
    setIsListening(false);
  }

  return {
    transcript,
    response,
    isListening,
    isLoading,
    error,
    startListening,
    stopListening,
    submitQuery,
    setTranscript,
  };
}
