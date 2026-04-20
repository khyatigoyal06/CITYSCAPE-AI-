export const LIVE_ALERTS = [
  {
    id: 1,
    type: "CRITICAL",
    title: "Accident on CBD Corridor",
    location: "Central Business District, Bengaluru",
    decision: "Take Residency Road",
    timeSaved: 14,
    confidence: 91,
    minutesAgo: 2,
    action: "Apply Route",
  },
  {
    id: 2,
    type: "MODERATE",
    title: "Heavy Rain expected",
    location: "Bengaluru City",
    decision: "Leave now or delay 45 min",
    timeSaved: 0,
    confidence: 84,
    minutesAgo: 5,
    action: "Set Reminder",
  },
  {
    id: 3,
    type: "INFO",
    title: "Metro delay - Green Line",
    location: "Green Line",
    decision: "Switch to bus route 201",
    timeSaved: 6,
    confidence: 78,
    minutesAgo: 8,
    action: "View Alternatives",
  },
];

export const INCIDENT_MARKERS = [
  {
    id: "m1",
    title: "Accident - CBD Corridor",
    severity: "critical",
    position: { lat: 12.9758, lng: 77.6048 },
    pulse: true,
  },
  {
    id: "m2",
    title: "Waterlogging - Silk Board",
    severity: "moderate",
    position: { lat: 12.9171, lng: 77.6239 },
    pulse: true,
  },
  {
    id: "m3",
    title: "Event - Cubbon Park",
    severity: "safe",
    position: { lat: 12.9763, lng: 77.5929 },
    pulse: false,
  },
];

export const TRAFFIC_TREND = [
  { slot: "8:00", traffic: 42 },
  { slot: "9:00", traffic: 57 },
  { slot: "10:00", traffic: 63 },
  { slot: "11:00", traffic: 69 },
  { slot: "12:00", traffic: 73 },
  { slot: "13:00", traffic: 70 },
];

export const CITY_CONTEXT = {
  weatherSummary: "Bengaluru - 28C - Rain likely",
  routeSummary: "Route via Residency Rd - 12 min saved - 91% confidence",
  stats: {
    trafficIndex: 73,
    activeUsers: 847,
    reportsToday: 23,
    aiResponseSeconds: 0.3,
  },
};
