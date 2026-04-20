import {
  addDoc,
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";
import { useEffect, useMemo, useState } from "react";
import { db } from "../services/firebase";

const FALLBACK_REPORTS = [
  {
    id: "f1",
    type: "Waterlogging",
    location: "Silk Board",
    severity: "high",
    votes: 3,
    status: "validated",
    minutesAgo: 8,
    alerted: 147,
  },
  {
    id: "f2",
    type: "Pothole",
    location: "Koramangala 4th Block",
    severity: "medium",
    votes: 1,
    status: "pending",
    minutesAgo: 1,
    alerted: 0,
  },
  {
    id: "f3",
    type: "Accident",
    location: "CBD Corridor",
    severity: "high",
    votes: 5,
    status: "validated",
    minutesAgo: 22,
    alerted: 891,
  },
];

export function useFirebaseReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!db) {
      setReports(FALLBACK_REPORTS);
      setLoading(false);
      setError("Firebase is not configured, showing reliable demo feed.");
      return undefined;
    }

    const feedQuery = query(collection(db, "communityReports"), orderBy("timestamp", "desc"), limit(25));

    const unsubscribe = onSnapshot(
      feedQuery,
      (snapshot) => {
        const next = snapshot.docs.map((entry) => ({
          id: entry.id,
          ...entry.data(),
        }));
        setReports(next);
        setLoading(false);
      },
      () => {
        setReports(FALLBACK_REPORTS);
        setLoading(false);
        setError("Realtime sync failed, using fallback feed.");
      },
    );

    return unsubscribe;
  }, []);

  const stats = useMemo(() => {
    const validated = reports.filter((r) => r.status === "validated").length;
    const pending = reports.filter((r) => r.status === "pending").length;

    return {
      todayCount: reports.length,
      validated,
      pending,
    };
  }, [reports]);

  async function submitReport(payload) {
    if (!db) {
      setReports((current) => [
        {
          id: `fallback-${Date.now()}`,
          ...payload,
          votes: 1,
          status: "pending",
          minutesAgo: 0,
          timestamp: new Date().toISOString(),
        },
        ...current,
      ]);
      return { fallback: true };
    }

    await addDoc(collection(db, "communityReports"), {
      ...payload,
      votes: 1,
      status: "pending",
      timestamp: serverTimestamp(),
    });

    return { fallback: false };
  }

  async function confirmReport(reportId) {
    if (!db) {
      setReports((current) =>
        current.map((report) => {
          if (report.id !== reportId) {
            return report;
          }

          const votes = (report.votes || 0) + 1;
          const validated = votes >= 3;

          return {
            ...report,
            votes,
            status: validated ? "validated" : "pending",
            alerted: validated ? Math.floor(80 + Math.random() * 900) : report.alerted,
          };
        }),
      );
      return;
    }

    const reportRef = doc(db, "communityReports", reportId);

    await runTransaction(db, async (transaction) => {
      const snapshot = await transaction.get(reportRef);
      if (!snapshot.exists()) {
        return;
      }

      const current = snapshot.data();
      const votes = (current.votes || 0) + 1;
      const validated = votes >= 3;

      transaction.update(reportRef, {
        votes,
        status: validated ? "validated" : "pending",
        alerted: validated ? Math.floor(80 + Math.random() * 900) : current.alerted || 0,
      });
    });
  }

  return {
    reports,
    loading,
    error,
    stats,
    submitReport,
    confirmReport,
  };
}
