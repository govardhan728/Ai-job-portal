import { useEffect, useState } from "react";
import { jobService, studentService, aiService } from "../services/api.js";
import { sendJobApplicationEmail, getEmailConfig, saveEmailConfig } from "../services/emailService.js";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [activeGapJobId, setActiveGapJobId] = useState(null);
  const [gapData, setGapData] = useState(null);
  const [gapLoading, setGapLoading] = useState(false);
  const [applyingJobId, setApplyingJobId] = useState(null);

  // EmailJS Settings Modal State
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [configForm, setConfigForm] = useState(getEmailConfig());
  const [configSaved, setConfigSaved] = useState(false);
  const [testEmailStatus, setTestEmailStatus] = useState("");
  const [customApplicantEmail, setCustomApplicantEmail] = useState(() => {
    try {
      const stored = localStorage.getItem("user");
      if (stored) return JSON.parse(stored).email || "";
    } catch (e) {
      console.error(e);
    }
    return "";
  });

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

  const getCurrentUser = () => {
    if (customApplicantEmail.trim()) {
      return {
        email: customApplicantEmail.trim(),
        fullName: customApplicantEmail.split("@")[0],
        role: "STUDENT",
      };
    }
    try {
      const stored = localStorage.getItem("user");
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }
    return {
      email: "candidate@gmail.com",
      fullName: "Job Applicant",
      role: "STUDENT",
    };
  };

  const handleApply = async (jobId) => {
    try {
      setMessage("");
      setError("");
      setApplyingJobId(jobId);

      const job = jobs.find((j) => j.id === jobId);
      const user = getCurrentUser();

      // Submit application record
      await studentService.applyToJob(jobId);

      // Trigger Email Notification (EmailJS)
      if (job) {
        const emailResult = await sendJobApplicationEmail({ user, job });
        if (emailResult.emailSent) {
          setMessage(
            `🎉 Application for ${job.company} submitted! 📩 A confirmation email has been sent to ${user.email}. Check your Gmail inbox & phone notifications!`
          );
        } else {
          setShowEmailModal(true);
          setMessage(
            `⚠️ Application submitted (ID: ${emailResult.applicationId}), but no email was sent because EmailJS keys are not configured yet. Complete the 3 fields below to receive real Gmail notifications!`
          );
        }
      } else {
        setMessage("✅ Application submitted successfully!");
      }
    } catch (err) {
      setError(err.message || "Please login as Student to apply for jobs.");
    } finally {
      setApplyingJobId(null);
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

  const handleSaveEmailConfig = (e) => {
    e.preventDefault();
    saveEmailConfig(configForm);
    setConfigSaved(true);
    setTimeout(() => setConfigSaved(false), 3000);
  };

  const handleSendTestEmail = async () => {
    setTestEmailStatus("Sending test email...");
    const user = getCurrentUser();
    const testJob = {
      title: "Technology Consultant & Software Engineer",
      company: "EY (Ernst & Young)",
      location: "Bangalore / Hybrid",
      salary: "$115,000 - $140,000",
    };

    saveEmailConfig(configForm);
    const res = await sendJobApplicationEmail({ user, job: testJob });
    if (res.emailSent) {
      setTestEmailStatus(`✅ Email sent successfully to ${user.email}! Check your inbox/phone.`);
    } else {
      setTestEmailStatus(`⚠️ Email delivery failed: ${res.error || "Missing or invalid keys"}`);
    }
  };

  const hasConfig = Boolean(configForm.serviceId && configForm.templateId && configForm.publicKey);

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-6">
        
        {/* Header */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900">Explore Jobs & AI Matching</h1>
              <p className="mt-2 text-sm text-slate-600">
                Browse active tech openings, run AI skill-gap analysis, and apply directly.
              </p>
            </div>
            
            {/* Email Notification Button */}
            <button
              onClick={() => setShowEmailModal(true)}
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100 transition shadow-sm"
            >
              <span>📧</span>
              <span>Email Alerts:</span>
              <span className={`inline-block w-2 h-2 rounded-full ${hasConfig ? "bg-emerald-500" : "bg-amber-400"}`}></span>
              <span>{hasConfig ? "Connected" : "Configure Keys"}</span>
            </button>
          </div>

          <form onSubmit={handleSearch} className="mt-6 flex gap-3">
            <input
              type="text"
              placeholder="Search by job title, skill (e.g. Java, React, Python), or company (e.g. EY)..."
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
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-xs font-bold text-emerald-800 shadow-sm flex items-start gap-2">
            <span>✨</span>
            <div className="flex-1">{message}</div>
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
                className={`flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-md ${
                  job.company?.includes("EY") ? "border-amber-300 ring-1 ring-amber-200" : "border-slate-200 hover:border-indigo-300"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-lg font-extrabold text-slate-900 line-clamp-1">{job.title}</h2>
                      <p className="text-xs font-bold text-blue-600 mt-0.5">{job.company || "Northwind Tech"}</p>
                    </div>
                    {job.company?.includes("EY") ? (
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-700 border border-amber-200">
                        ⭐ Featured
                      </span>
                    ) : (
                      <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700 border border-indigo-100">
                        ⚡ AI Analyzed
                      </span>
                    )}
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
                      disabled={applyingJobId === job.id}
                      className="flex-1 rounded-lg bg-blue-600 py-2 text-xs font-bold text-white shadow hover:bg-blue-700 disabled:opacity-50 transition"
                    >
                      {applyingJobId === job.id ? "Submitting & Sending Mail..." : "Apply Now"}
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

        {/* EmailJS Settings Modal */}
        {showEmailModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <span>📩</span> Email Notification Configuration
                </h3>
                <button
                  onClick={() => setShowEmailModal(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  ✕
                </button>
              </div>

              <div className="rounded-xl bg-blue-50 p-3 text-[11px] text-blue-900 leading-relaxed border border-blue-200">
                <strong>How it works:</strong> When you apply for a job (like EY), EmailJS sends an authentic confirmation email directly to your Gmail inbox so your phone receives an immediate push notification!
              </div>

              <form onSubmit={handleSaveEmailConfig} className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700">Your Real Gmail Address (where you want the email):</label>
                  <input
                    type="email"
                    placeholder="e.g. govardhanraju26@gmail.com"
                    value={customApplicantEmail}
                    onChange={(e) => setCustomApplicantEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs outline-none focus:border-blue-500 bg-amber-50/50"
                  />
                  <p className="mt-0.5 text-[10px] text-slate-500">Emails and phone alerts will be sent directly to this address.</p>
                </div>

                <div>
                  <label className="font-bold text-slate-700">Service ID (from EmailJS)</label>
                  <input
                    type="text"
                    placeholder="e.g. service_xxxxxxx"
                    value={configForm.serviceId}
                    onChange={(e) => setConfigForm({ ...configForm, serviceId: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700">Template ID (from EmailJS)</label>
                  <input
                    type="text"
                    placeholder="e.g. template_xxxxxxx"
                    value={configForm.templateId}
                    onChange={(e) => setConfigForm({ ...configForm, templateId: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700">Public Key (Account &gt; API Keys)</label>
                  <input
                    type="text"
                    placeholder="e.g. user_xxxxxxx / xxxxxxx"
                    value={configForm.publicKey}
                    onChange={(e) => setConfigForm({ ...configForm, publicKey: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs outline-none focus:border-blue-500"
                  />
                </div>

                {configSaved && (
                  <p className="text-xs font-bold text-emerald-600">✅ Configuration saved to browser storage!</p>
                )}

                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 rounded-lg bg-blue-600 py-2 font-bold text-white shadow hover:bg-blue-700"
                  >
                    Save Configuration
                  </button>
                  <button
                    type="button"
                    onClick={handleSendTestEmail}
                    className="rounded-lg border border-slate-300 px-3 py-2 font-bold text-slate-700 hover:bg-slate-100"
                  >
                    Send Test Email to Me
                  </button>
                </div>

                {testEmailStatus && (
                  <p className="mt-2 rounded-lg bg-slate-100 p-2 text-[11px] font-semibold text-slate-800">
                    {testEmailStatus}
                  </p>
                )}
              </form>

              <div className="border-t pt-3 text-[11px] text-slate-500">
                Need free keys? Sign up in 1 minute at <a href="https://www.emailjs.com" target="_blank" rel="noreferrer" className="text-blue-600 underline font-semibold">emailjs.com</a>.
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Jobs;
