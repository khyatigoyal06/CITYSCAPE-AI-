import { Suspense, lazy } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

const LandingPage = lazy(() => import("./pages/LandingPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const TrafficPage = lazy(() => import("./pages/TrafficPage"));
const VoiceAssistantPage = lazy(() => import("./pages/VoiceAssistantPage"));
const ReportIncidentPage = lazy(() => import("./pages/ReportIncidentPage"));

function App() {
  const location = useLocation();
  const isAccessibleMode = location.pathname === "/voice-assistant";

  return (
    <div className="min-h-screen bg-city-grid">
      <Navbar />
      <main
        className={[
          "mx-auto flex min-h-[calc(100vh-88px)] w-full flex-col pb-8 pt-5",
          isAccessibleMode ? "max-w-none px-3 sm:px-4" : "max-w-7xl px-3 sm:px-5 lg:px-8",
        ].join(" ")}
      >
        <Suspense
          fallback={
            <div className="panel mx-4 flex min-h-[320px] items-center justify-center p-8 text-sm uppercase tracking-[0.28em] text-cyanpulse sm:mx-6 lg:mx-8">
              Loading CityScape AI
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/traffic" element={<TrafficPage />} />
            <Route path="/voice-assistant" element={<VoiceAssistantPage />} />
            <Route path="/report-incident" element={<ReportIncidentPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      {!isAccessibleMode ? <Footer /> : null}
    </div>
  );
}

export default App;
