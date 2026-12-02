import { useEffect, useState } from "react";
import { studentService } from "../services/api.js";
import { Link } from "react-router-dom";

export default function SavedJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadSavedJobs = async () => {
      try {
        const data = await studentService.savedJobs();
        setJobs(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("Failed to load saved jobs. Make sure you are logged in as Student.");
      } finally {
        setLoading(false);
      }
    };

    loadSavedJobs();
  }, []);

  const handleApply = async (jobId) => {
    try {
      setMessage("");
      await studentService.applyToJob(jobId);
      setMessage("✅ Successfully applied to job!");
    } catch (err) {
      setError(err.message || "Failed to apply.");
    }
  };

  const handleRemove = async (jobId) => {
    try {
      setMessage("");
      await studentService.unsaveJob(jobId);
      setJobs((prev) => prev.filter((job) => job.id !== jobId));
      setMessage("🗑️ Job removed from saved list.");
    } catch (err) {
      setError(err.message || "Failed to remove saved job.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-5xl space-y-6 animate-fade-in-up">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <span>⭐</span> Your Saved Jobs ({jobs.length})
            </h1>
            <p className="mt-1 text-xs text-slate-600">Shortlisted job openings saved for later application.</p>
          </div>
          <Link to="/jobs" className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow hover:bg-blue-700 transition">
            🔍 Browse More Jobs
          </Link>
        </div>

        {message && (
          <div className="rounded-xl bg-emerald-50 p-4 border border-emerald-200 text-xs font-bold text-emerald-800 animate-slide-down">
            {message}
          </div>
        )}

        {error && (
          <div className="rounded-xl bg-rose-50 p-4 border border-rose-200 text-xs font-bold text-rose-800">
            {error}
          </div>
        )}

        {loading ? (
          <p className="text-xs text-slate-500 font-semibold">Loading saved jobs...</p>
        ) : jobs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-xs text-slate-500">
            You haven't saved any jobs yet. Browse jobs and click <strong>"⭐ Save"</strong> to add them here!
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {jobs.map((job) => (
              <div key={job.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3 hover:shadow-md transition">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base">{job.title}</h3>
                    <p className="text-xs font-bold text-blue-600">{job.company} • {job.location}</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-800 shrink-0">
                    {job.salary || "Competitive"}
                  </span>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2">{job.description}</p>

                <div className="pt-2 flex gap-2">
                  <button
                    onClick={() => handleApply(job.id)}
                    className="flex-1 rounded-lg bg-blue-600 py-2 text-xs font-bold text-white shadow hover:bg-blue-700 transition"
                  >
                    Apply Now
                  </button>
                  <button
                    onClick={() => handleRemove(job.id)}
                    className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 transition"
                  >
                    🗑️ Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
