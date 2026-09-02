import { useEffect, useState } from "react";
import { jobService, studentService, aiService } from "../services/api.js";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [activeGapJobId, setActiveGapJobId] = useState(null);
  const [gapData, setGapData] = useState(null);
  const [gapLoading, setGapLoading] = useState(false);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await jobService.getAllJobs();
      setJobs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Load jobs error:", err);
      setError(err.message || "Failed to load jobs");
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!keyword.trim()) {
      loadJobs();
      return;
    }

    try {
      setLoading(true);
      const data = await jobService.search(keyword.trim());
      setJobs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Search error:", err);
      setError(err.message || "Search failed");
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (jobId) => {
    try {
      setMessage("");
      setError("");
      await studentService.applyToJob(jobId);
      setMessage("✅ Application submitted successfully!");
    } catch (err) {
      setError(err.message || "Please login as Student to apply for jobs.");
    }
  };

  const handleSave = async (jobId) => {
    try {
      setMessage("");
      setError("");
      await studentService.saveJob(jobId);
      setMessage("⭐ Job saved to your dashboard!");
    } catch (err) {
      setError(err.message || "Please login as Student to save jobs.");
    }
  };

  const handleSkillGap = async (jobId) => {
    if (activeGapJobId === jobId) {
      setActiveGapJobId(null);
      return;
    }

    setActiveGapJobId(jobId);
    setGapData(null);
    setGapLoading(true);

    try {
      const res = await aiService.analyzeSkillGap(jobId, "Java, Spring Boot, React, SQL");
      setGapData(res);
    } catch (err) {
      console.error(err);
    } finally {
      setGapLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-6">
        
        {/* Header */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-extrabold text-slate-900">Explore Jobs & AI Matching</h1>
          <p className="mt-2 text-sm text-slate-600">
            Browse active tech openings, run AI skill-gap analysis, and apply directly.
          </p>

          <form onSubmit={handleSearch} className="mt-6 flex gap-3">
            <input
              type="text"
              placeholder="Search by job title, skill (e.g. Java, React, Python), or company..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow hover:from-blue-700 hover:to-indigo-700 transition"
            >
              Search Jobs
            </button>
          </form>
        </div>

        {message && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-bold text-emerald-800">
            {message}
          </div>
        )}

        {error && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-bold text-rose-800">
            ⚠️ {error}
          </div>
        )}

        {loading && <p className="text-sm text-slate-600 font-semibold">Loading available jobs...</p>}

        {!loading && jobs.length === 0 && !error && (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
            <p className="text-slate-600 text-sm">No jobs match your search criteria. Try a different keyword!</p>
          </div>
        )}

        {!loading && jobs.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-lg font-extrabold text-slate-900 line-clamp-1">{job.title}</h2>
                      <p className="text-xs font-bold text-blue-600 mt-0.5">{job.company || "Northwind Tech"}</p>
                    </div>
                    <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700 border border-indigo-100">
                      ⚡ AI Analyzed
                    </span>
                  </div>

                  <p className="mt-2 text-xs font-medium text-slate-500">📍 {job.location || "Remote"}</p>

                  <p className="mt-3 text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {job.description}
                  </p>

                  {job.salary && (
                    <p className="mt-3 text-xs font-extrabold text-slate-900">
                      💰 Salary: {job.salary}
                    </p>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleApply(job.id)}
                      className="flex-1 rounded-lg bg-blue-600 py-2 text-xs font-bold text-white shadow hover:bg-blue-700 transition"
                    >
                      Apply Now
                    </button>
                    <button
                      onClick={() => handleSave(job.id)}
                      className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
                    >
                      ⭐ Save
                    </button>
                  </div>

                  <button
                    onClick={() => handleSkillGap(job.id)}
                    className="w-full rounded-lg border border-indigo-200 bg-indigo-50/50 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100 transition"
                  >
                    📊 Check AI Skill Gap
                  </button>

                  {/* AI Skill Gap Drawer */}
                  {activeGapJobId === job.id && (
                    <div className="mt-3 rounded-xl bg-slate-50 p-4 border border-slate-200 text-xs space-y-2">
                      <h4 className="font-bold text-slate-900">Skill Gap Breakdown</h4>
                      {gapLoading ? (
                        <p className="text-slate-500">Analyzing skills...</p>
                      ) : gapData ? (
                        <>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-700">Role Match:</span>
                            <span className="font-extrabold text-emerald-600">{gapData.matchPercentage}%</span>
                          </div>
                          <div>
                            <span className="font-bold text-rose-700">Missing Skills:</span>
                            <p className="text-slate-600">{gapData.missingSkills?.join(", ") || "None!"}</p>
                          </div>
                          <div>
                            <span className="font-bold text-indigo-700">Advice:</span>
                            <p className="text-slate-600 text-[11px]">{gapData.roadmapAdvice}</p>
                          </div>
                        </>
                      ) : null}
                    </div>
                  )}
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default Jobs;