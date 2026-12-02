import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { studentService } from "../services/api.js";
import AiJobRecommendations from "../components/AiJobRecommendations.jsx";
import AiResumeAnalyzer from "../components/AiResumeAnalyzer.jsx";

export default function StudentDashboard() {
  const [profile, setProfile] = useState(null);
  const [savedJobs, setSavedJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [activeTab, setActiveTab] = useState("recommendations"); // 'recommendations' | 'analyzer' | 'jobs'
  const [uploadedResume] = useState(() => {
    try {
      const raw = localStorage.getItem("uploadedResume");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [profileData, savedData, appliedData] = await Promise.all([
          studentService.profile(),
          studentService.savedJobs(),
          studentService.appliedJobs(),
        ]);
        setProfile(profileData);
        setSavedJobs(savedData || []);
        setAppliedJobs(appliedData || []);
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
      }
    };

    loadData();
  }, []);

  const handleRemoveSavedJob = async (jobId) => {
    try {
      await studentService.unsaveJob(jobId);
      setSavedJobs((prev) => prev.filter((job) => job.id !== jobId));
    } catch (error) {
      console.error("Failed to remove saved job:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-6xl space-y-6">
        
        {/* Header Profile Section */}
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 animate-fade-in-up">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-blue-100 p-2 text-xl text-blue-700">🎓</span>
                <h1 className="text-2xl font-extrabold text-slate-900">
                  Welcome back, {profile?.fullName || profile?.email || "Student"}!
                </h1>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                Explore AI job matches, analyze your resume ATS score, and track your applications.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-700">
                {profile?.skills && (
                  <>
                    <span className="font-bold text-slate-900">Your Skills:</span>
                    <span className="rounded border border-slate-200 bg-slate-100 px-2 py-0.5 font-semibold text-slate-800">
                      {profile.skills}
                    </span>
                  </>
                )}
                {(uploadedResume?.fileName || profile?.resumeName) && (
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-bold text-emerald-700">
                    📄 Resume: {uploadedResume?.fileName || profile?.resumeName}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow hover:bg-blue-700 transition"
                to="/edit-profile"
              >
                ✏️ Edit Profile
              </Link>
              <Link
                className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
                to="/upload-resume"
              >
                📂 Upload Resume
              </Link>
            </div>
          </div>
        </div>

        {/* Dashboard AI & Jobs Navigation Tabs */}
        <div className="flex border-b border-slate-200 gap-4 text-sm font-bold text-slate-600">
          <button
            onClick={() => setActiveTab("recommendations")}
            className={`pb-3 transition flex items-center gap-1.5 ${
              activeTab === "recommendations"
                ? "border-b-2 border-indigo-600 text-indigo-600 font-extrabold"
                : "hover:text-slate-900"
            }`}
          >
            <span>🎯</span> AI Job Match & Recommendations
          </button>

          <button
            onClick={() => setActiveTab("analyzer")}
            className={`pb-3 transition flex items-center gap-1.5 ${
              activeTab === "analyzer"
                ? "border-b-2 border-blue-600 text-blue-600 font-extrabold"
                : "hover:text-slate-900"
            }`}
          >
            <span>✨</span> AI Resume Analyzer
          </button>

          <button
            onClick={() => setActiveTab("jobs")}
            className={`pb-3 transition flex items-center gap-1.5 ${
              activeTab === "jobs"
                ? "border-b-2 border-slate-900 text-slate-900 font-extrabold"
                : "hover:text-slate-900"
            }`}
          >
            <span>📌</span> Saved & Applied Jobs ({savedJobs.length + appliedJobs.length})
          </button>
        </div>

        {/* Tab Contents */}
        {activeTab === "recommendations" && (
          <AiJobRecommendations userSkills={profile?.skills || "Java, Spring Boot, React, SQL"} />
        )}

        {activeTab === "analyzer" && <AiResumeAnalyzer />}

        {activeTab === "jobs" && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <span>⭐</span> Saved Jobs ({savedJobs.length})
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                {savedJobs.length === 0 ? (
                  <li className="text-slate-500 italic text-xs">No saved jobs yet. Explore jobs to save positions!</li>
                ) : (
                  savedJobs.map((job) => (
                    <li key={job.id} className="rounded-lg border border-slate-100 p-3 bg-slate-50 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <Link to={`/job/${job.id}`} className="font-bold text-indigo-600 hover:underline block truncate">{job.title}</Link>
                        <p className="text-xs text-slate-600">{job.company} • {job.location}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs font-semibold text-slate-500 hidden sm:inline">{job.salary}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveSavedJob(job.id)}
                          className="rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-700 hover:bg-rose-100 transition"
                        >
                          🗑️ Remove
                        </button>
                      </div>
                    </li>
                  ))
                )}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <span>📥</span> Applied Jobs ({appliedJobs.length})
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                {appliedJobs.length === 0 ? (
                  <li className="text-slate-500 italic text-xs">No active applications yet.</li>
                ) : (
                  appliedJobs.map((app) => (
                    <li key={app.id} className="rounded-lg border border-slate-100 p-3 bg-slate-50 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-slate-900">{app.job?.title || "Job Application"}</p>
                        <p className="text-xs text-slate-600">{app.job?.company} • Applied: {app.appliedDate}</p>
                      </div>
                      <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-extrabold text-blue-800">
                        {app.status}
                      </span>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
