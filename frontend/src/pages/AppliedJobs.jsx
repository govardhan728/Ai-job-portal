import { useEffect, useState } from "react";
import { studentService } from "../services/api.js";
import { Link } from "react-router-dom";

export default function AppliedJobs() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadApplications = async () => {
      try {
        const data = await studentService.appliedJobs();
        setApplications(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("Failed to load application history. Please log in as Student.");
      } finally {
        setLoading(false);
      }
    };

    loadApplications();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-5xl space-y-6">
        
        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <span>📥</span> Submitted Applications ({applications.length})
            </h1>
            <p className="mt-1 text-xs text-slate-600">Track application status and updates from hiring managers.</p>
          </div>
          <Link to="/jobs" className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow hover:bg-blue-700">
            🔍 Explore Open Positions
          </Link>
        </div>

        {error && (
          <div className="rounded-xl bg-rose-50 p-4 border border-rose-200 text-xs font-bold text-rose-800">
            {error}
          </div>
        )}

        {loading ? (
          <p className="text-xs text-slate-500 font-semibold">Loading applications...</p>
        ) : applications.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-xs text-slate-500">
            No active job applications found. Browse jobs and click <strong>"Apply Now"</strong> to submit your profile!
          </div>
        ) : (
          <div className="space-y-3">
            {applications.map((app) => (
              <div key={app.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex items-center justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">{app.job?.title || "Job Application"}</h3>
                  <p className="text-xs font-bold text-blue-600">{app.job?.company} • {app.job?.location}</p>
                  <p className="text-[11px] text-slate-500 mt-1">Submitted on: {app.appliedDate || "Recently"}</p>
                </div>
                <div className="text-right">
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-extrabold text-blue-800">
                    {app.status || "APPLIED"}
                  </span>
                  <p className="text-[10px] text-slate-400 mt-1">Under Review</p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
