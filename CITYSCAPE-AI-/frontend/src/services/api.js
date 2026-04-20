const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });

  if (!response.ok) {
    const fallbackMessage = `Request failed with status ${response.status}`;
    let detail = fallbackMessage;

    try {
      const data = await response.json();
      detail = data?.detail || fallbackMessage;
    } catch {
      detail = fallbackMessage;
    }

    throw new Error(detail);
  }

  return response.json();
}

export function getCityPulse() {
  return request("/api/city-pulse");
}

export function getDecision(payload) {
  return request("/api/decision", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getVoiceDecision(transcript) {
  return request("/api/voice-query", {
    method: "POST",
    body: JSON.stringify({ transcript }),
  });
}
