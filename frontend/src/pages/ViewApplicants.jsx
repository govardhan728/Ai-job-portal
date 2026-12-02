import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { recruiterService } from "../services/api.js";

export default function ViewApplicants() {
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState("");
  const [applicants, setApplicants] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [loadingApplicants, setLoadingApplicants] = useState(false);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        setLoadingJobs(true);
        const data = await recruiterService.jobs();
        const safeJobs = Array.isArray(data) ? data : [];
        setJobs(safeJobs);
        if (safeJobs[0]?.id) {
          setSelectedJobId(String(safeJobs[0].id));
        }
      } catch (error) {
        console.error("Failed to load jobs:", error);
        setJobs([]);
      } finally {
        setLoadingJobs(false);
      }
    };

    loadJobs();
  }, []);

  useEffect(() => {
    if (!selectedJobId) {
      setApplicants([]);
      return;
    }

    const loadApplicants = async () => {
      try {
        setLoadingApplicants(true);
        const data = await recruiterService.applicants(selectedJobId);
        setApplicants(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load applicants:", error);
        setApplicants([]);
      } finally {
        setLoadingApplicants(false);
      }
    };

    loadApplicants();
  }, [selectedJobId]);

  const handleStatusChange = (applicationId, newStatus) => {
    setApplicants((prev) =>
      prev.map((app) => (app.id === applicationId ? { ...app, status: newStatus } : app))
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-4xl space-y-6 animate-fade-in-up">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">👥 View Applicants</h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Review candidates who applied to each posted role and check their ATS scores.
              </p>
            </div>
            <Link
              to="/recruiter-dashboard"
              className="self-start sm:self-auto rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
            >
              ← Dashboard
            </Link>
          </div>

          {loadingJobs ? (
            <p className="mt-6 text-xs font-semibold text-slate-500">Loading job postings...</p>
          ) : jobs.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-10 text-center text-xs text-slate-500">
              No posted jobs found yet. Post a job first to receive applicants!
            </div>
          ) : (
            <>
              <div className="mt-6">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Select Job Opening
                </label>
                <select
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium outline-none focus:border-blue-500"
                  value={selectedJobId}
                  onChange={(e) => setSelectedJobId(e.target.value)}
                >
                  {jobs.map((job) => (
                    <option key={job.id} value={job.id}>
                      {job.title} — {job.company}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-6 space-y-3">
                {loadingApplicants ? (
                  <p className="text-xs font-semibold text-slate-500">Loading applicants...</p>
                ) : applicants.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-xs text-slate-500">
                    No applicants yet for this opening.
                  </div>
                ) : (
                  applicants.map((application) => (
                    <div
                      key={application.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 hover:border-indigo-200 transition"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-extrabold text-slate-900 text-sm">
                            {application.applicant?.fullName || application.applicant?.email || "Candidate"}
                          </p>
                          {application.atsScore && (
                            <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[10px] font-extrabold text-indigo-800">
                              ATS Score: {application.atsScore}%
                            </span>
                          )}
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                              application.status === "SHORTLISTED"
                                ? "bg-emerald-100 text-emerald-800"
                                : application.status === "REJECTED"
                                ? "bg-rose-100 text-rose-800"
                                : "bg-blue-100 text-blue-800"
                            }`}
                          >
                            {application.status || "APPLIED"}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600">{application.applicant?.email}</p>
                        {application.applicant?.skills && (
                          <p className="text-[11px] text-slate-500">
                            Skills: <span className="font-semibold text-slate-700">{application.applicant.skills}</span>
                          </p>
                        )}
                        {application.applicant?.resumeName && (
                          <p className="text-[11px] text-blue-700 font-semibold">
                            📄 {application.applicant.resumeName}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleStatusChange(application.id, "SHORTLISTED")}
                          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
                        >
                          ✅ Shortlist
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStatusChange(application.id, "REJECTED")}
                          className="rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50 transition"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
