import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { recruiterService } from "../services/api.js";

export default function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadJobs = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await recruiterService.jobs();
      setJobs(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Failed to load jobs.");
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleDelete = async (id) => {
    try {
      setMessage("");
      setError("");
      await recruiterService.deleteJob(id);
      setJobs((prev) => prev.filter((job) => job.id !== id));
      setMessage("✅ Job listing deleted successfully.");
    } catch (err) {
      setError(err.message || "Failed to delete job.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-4xl space-y-6 animate-fade-in-up">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">⚙️ Manage Jobs</h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Keep your posted roles current and remove outdated listings.
              </p>
            </div>
            <div className="flex gap-2">
              <Link
                to="/post-job"
                className="rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-bold text-white shadow hover:bg-blue-700 transition"
              >
                ➕ Post Job
              </Link>
              <Link
                to="/recruiter-dashboard"
                className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
              >
                ← Dashboard
              </Link>
            </div>
          </div>

          {message && (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800 animate-slide-down">
              {message}
            </div>
          )}

          {error && (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-800">
              ⚠️ {error}
            </div>
          )}

          {loading ? (
            <p className="mt-6 text-xs font-semibold text-slate-500">Loading posted jobs...</p>
          ) : jobs.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-10 text-center text-xs text-slate-500">
              No active jobs to manage. Click <strong>Post Job</strong> to create a new listing!
            </div>
          ) : (
            <ul className="mt-6 space-y-3">
              {jobs.map((job) => (
                <li
                  key={job.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4 hover:border-indigo-200 transition"
                >
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{job.title}</p>
                    <p className="text-xs text-slate-600">
                      {job.company} • {job.location} {job.salary ? `• ${job.salary}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to="/view-applicants"
                      className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100 transition"
                    >
                      👥 Applicants
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(job.id)}
                      className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700 transition"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
