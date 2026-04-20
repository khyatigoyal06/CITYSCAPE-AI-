import CommunityFeed from "../components/CommunityFeed";
import ReportForm from "../components/ReportForm";
import { useFirebaseReports } from "../hooks/useFirebase";

function ReportIncidentPage() {
  const { reports, loading, error, stats, submitReport, confirmReport } = useFirebaseReports();

  return (
    <div className="space-y-4">
      <section className="rounded-[2rem] border border-white/10 bg-[#121a32d9] p-5 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-cyan-200">Community Contribute</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Report incidents and validate in real time</h1>
        <p className="mt-3 text-sm text-slate-300">
          Submit a city incident, crowd-confirm reports, and automatically promote validated updates into commuter alerts.
        </p>
        {error ? <p className="mt-2 text-sm text-amber-200">{error}</p> : null}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <ReportForm onSubmitReport={submitReport} />
        <CommunityFeed reports={reports} stats={stats} loading={loading} onConfirm={confirmReport} />
      </section>
    </div>
  );
}

export default ReportIncidentPage;
