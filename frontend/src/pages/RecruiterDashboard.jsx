import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { recruiterService } from "../services/api.js";

export default function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const data = await recruiterService.jobs();
        setJobs(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load recruiter jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-6xl space-y-6 animate-fade-in-up">
        {/* Recruiter Header */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-indigo-100 p-2 text-xl text-indigo-700">🏢</span>
                <h1 className="text-2xl font-extrabold text-slate-900">Recruiter Dashboard</h1>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                Post new openings, manage job listings, and view candidate applications.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                className="rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow hover:from-blue-700 hover:to-indigo-700 transition"
                to="/post-job"
              >
                ➕ Post New Job
              </Link>
              <Link
                className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
                to="/manage-jobs"
              >
                ⚙️ Manage Jobs
              </Link>
              <Link
                className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
                to="/view-applicants"
              >
                👥 View Applicants
              </Link>
            </div>
          </div>
        </div>

        {/* Posted Jobs Grid */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Your Posted Jobs ({jobs.length})</h2>

          {loading ? (
            <p className="text-xs text-slate-500">Loading your job postings...</p>
          ) : jobs.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-xs text-slate-500">
              You haven't posted any jobs yet. Click <strong>Post New Job</strong> above to get started!
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="rounded-xl border border-slate-200 p-4 bg-slate-50/50 space-y-2 hover:border-indigo-300 hover:shadow-sm transition"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-900 text-sm">{job.title}</h3>
                    <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-800">
                      Active
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{job.company} • {job.location} • {job.salary}</p>
                  <p className="text-xs text-slate-500 line-clamp-2">{job.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
