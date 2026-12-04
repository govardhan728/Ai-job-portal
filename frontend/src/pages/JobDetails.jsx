import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { aiService, jobService, studentService } from "../services/api.js";
import { sendJobApplicationEmail } from "../services/emailService.js";

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [saved, setSaved] = useState(false);
  const [gapData, setGapData] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadJob = async () => {
      try {
        setLoading(true);
        const [jobData, savedList] = await Promise.all([
          jobService.getJobById(id),
          studentService.savedJobs().catch(() => []),
        ]);
        setJob(jobData);
        if (Array.isArray(savedList) && jobData?.id) {
          setSaved(savedList.some((j) => j.id === jobData.id));
        }
      } catch (err) {
        setError(err.message || "Failed to load job details.");
      } finally {
        setLoading(false);
      }
    };
    loadJob();
  }, [id]);

  const handleApply = async () => {
    if (!job) return;
    try {
      setApplying(true);
      setMessage("");
      setError("");
      await studentService.applyToJob(job.id);
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const mailRes = await sendJobApplicationEmail({ user, job });
      setMessage(
        mailRes.emailSent
          ? `🎉 Application submitted for ${job.company}! Confirmation email sent to ${user.email || "your Gmail"}.`
          : `✅ Application submitted (ID: ${mailRes.applicationId})! Track it anytime in Job Tracker.`
      );
    } catch (err) {
      setError(err.message || "Failed to apply for this job.");
    } finally {
      setApplying(false);
    }
  };

  const handleToggleSave = async () => {
    if (!job) return;
    try {
      if (saved) {
        await studentService.unsaveJob(job.id);
        setSaved(false);
        setMessage("🗑️ Removed from saved jobs.");
      } else {
        await studentService.saveJob(job.id);
        setSaved(true);
        setMessage("⭐ Saved to your shortlist!");
      }
    } catch (err) {
      setError(err.message || "Could not update saved job.");
    }
  };

  const handleCheckSkillGap = async () => {
    if (!job) return;
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const res = await aiService.analyzeSkillGap(job.id, user?.skills || "Java, Spring Boot, React, SQL");
      setGapData(res);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-10 text-center text-sm font-semibold text-slate-600">
        Loading job details...
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-slate-50 p-10 text-center">
        <p className="text-sm font-bold text-slate-700">Job not found.</p>
        <Link to="/jobs" className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white">
          ← Back to Browse Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-4xl space-y-6 animate-fade-in-up">
        <Link to="/jobs" className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline">
          ← Back to All Jobs
        </Link>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="space-y-1.5">
              <div className="flex flex-wrap gap-2">
                {job.category && (
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 border border-indigo-200">
                    {job.category}
                  </span>
                )}
                {job.jobType && (
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200">
                    {job.jobType}
                  </span>
                )}
                {job.branch && (
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                    {job.branch}
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{job.title}</h1>
              <p className="text-sm font-bold text-blue-600">
                {job.company} • 📍 {job.location || "Remote"}
              </p>
            </div>
            {job.salary && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2 text-right shrink-0">
                <p className="text-[10px] font-bold uppercase text-emerald-700">Compensation</p>
                <p className="text-sm font-extrabold text-emerald-900">{job.salary}</p>
              </div>
            )}
          </div>

          {message && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-bold text-emerald-800 animate-slide-down">
              {message}
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs font-bold text-rose-800">
              ⚠️ {error}
            </div>
          )}

          <div className="space-y-2">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">Role Overview &amp; Skills</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{job.description}</p>
            {job.experience && (
              <p className="text-xs font-semibold text-slate-500 pt-1">
                Experience / Batch: <span className="text-slate-800">{job.experience}</span>
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={handleApply}
              disabled={applying}
              className="flex-1 min-w-[160px] rounded-xl bg-blue-600 py-3 text-xs font-bold text-white shadow hover:bg-blue-700 transition disabled:opacity-50"
            >
              {applying ? "Submitting Application..." : "🚀 Apply Now"}
            </button>
            <button
              type="button"
              onClick={handleToggleSave}
              className={`rounded-xl border px-4 py-3 text-xs font-bold transition ${
                saved
                  ? "border-amber-300 bg-amber-50 text-amber-800"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {saved ? "✕ Remove Saved" : "⭐ Save Job"}
            </button>
            <button
              type="button"
              onClick={handleCheckSkillGap}
              className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-xs font-bold text-indigo-700 hover:bg-indigo-100 transition"
            >
              📊 Check Skill Gap
            </button>
            <Link
              to="/ats-checker"
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition"
            >
              📄 Check ATS Fit
            </Link>
          </div>

          {gapData && (
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 space-y-2 text-xs animate-slide-down">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-slate-900">AI Skill Gap Analysis</h3>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-extrabold text-emerald-800">
                  {gapData.matchPercentage}% Match
                </span>
              </div>
              <p className="text-slate-700">
                <strong>Missing Skills:</strong> {gapData.missingSkills?.join(", ") || "None!"}
              </p>
              <p className="text-indigo-700 font-semibold">{gapData.roadmapAdvice}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
