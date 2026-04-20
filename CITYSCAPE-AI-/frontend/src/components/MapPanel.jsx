import { GoogleMap, Marker, Polyline, useJsApiLoader } from "@react-google-maps/api";
import { motion } from "framer-motion";
import { MapPinned } from "lucide-react";
import { CITY_CONTEXT, INCIDENT_MARKERS } from "../data/demoData";

const center = { lat: 12.9716, lng: 77.5946 };
const routePath = [
  { lat: 12.9352, lng: 77.6245 },
  { lat: 12.9514, lng: 77.6101 },
  { lat: 12.9632, lng: 77.6038 },
  { lat: 12.9758, lng: 77.6048 },
];

const mapContainerStyle = {
  width: "100%",
  height: "100%",
  minHeight: "460px",
};

const darkMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#0f172a" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#8aa0c7" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0b1223" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#1e293b" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#172035" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#0f3058" }] },
];

function markerColor(severity) {
  if (severity === "critical") {
    return "#ff5b5b";
  }

  if (severity === "moderate") {
    return "#ffb800";
  }

  return "#00ff88";
}

function markerIcon(color) {
  return {
    path: window.google?.maps?.SymbolPath?.CIRCLE || 0,
    scale: 8,
    fillColor: color,
    fillOpacity: 1,
    strokeColor: "#0A0F1E",
    strokeWeight: 2,
  };
}

function MapPanel() {
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const mapId = import.meta.env.VITE_GOOGLE_MAP_ID;
  const hasValidMapsKey = Boolean(mapsApiKey) && !mapsApiKey.startsWith("your-");
  const validMapId = mapId && !mapId.startsWith("your-") ? mapId : undefined;

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: hasValidMapsKey ? mapsApiKey : "",
  });

  const hasMaps = hasValidMapsKey;

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0f172bcc] p-3 backdrop-blur-xl">
      <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0b1326]">
        {hasMaps && isLoaded ? (
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={center}
            zoom={12}
            options={{
              mapId: validMapId,
              disableDefaultUI: true,
              clickableIcons: false,
              styles: darkMapStyle,
            }}
          >
            {INCIDENT_MARKERS.map((marker) => (
              <Marker
                key={marker.id}
                position={marker.position}
                title={marker.title}
                icon={markerIcon(markerColor(marker.severity))}
              />
            ))}
            <Polyline
              path={routePath}
              options={{
                strokeColor: "#00D4FF",
                strokeOpacity: 0.95,
                strokeWeight: 5,
              }}
            />
          </GoogleMap>
        ) : (
          <div className="relative flex min-h-[460px] items-center justify-center bg-[radial-gradient(circle_at_20%_20%,rgba(0,212,255,0.15),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(255,184,0,0.16),transparent_32%),#0b1326]">
            <div className="absolute left-[30%] top-[35%] h-4 w-4 rounded-full bg-red-400">
              <span className="marker-pulse absolute inset-0 rounded-full bg-red-400/60" />
            </div>
            <div className="absolute left-[55%] top-[60%] h-4 w-4 rounded-full bg-amber-400">
              <span className="marker-pulse absolute inset-0 rounded-full bg-amber-400/60" />
            </div>
            <div className="absolute left-[62%] top-[42%] h-4 w-4 rounded-full bg-emerald-400" />
            <div className="absolute h-[2px] w-[56%] -rotate-[22deg] bg-cyan-300/90" />
            <p className="rounded-full border border-white/20 bg-black/50 px-4 py-2 text-sm text-slate-200">
              {!mapsApiKey
                ? "Google Maps key missing. Set VITE_GOOGLE_MAPS_API_KEY in frontend/.env and restart dev server."
                : !hasValidMapsKey
                  ? "Google Maps key is still a placeholder. Add your real VITE_GOOGLE_MAPS_API_KEY in frontend/.env and restart dev server."
                : loadError
                  ? "Google Maps failed to load. Check API key restrictions, billing, and Maps JavaScript API enablement."
                  : "Google Maps loading. Showing resilient demo map meanwhile."}
            </p>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="absolute bottom-4 left-4 right-4 rounded-2xl border border-emerald-400/30 bg-black/55 p-4 text-sm text-emerald-300 shadow-[0_0_30px_rgba(0,255,136,0.2)]"
        >
          <div className="flex items-center gap-2 font-medium">
            <MapPinned className="h-4 w-4" />
            {CITY_CONTEXT.routeSummary}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default MapPanel;
