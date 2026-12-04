import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { aiService, studentService } from "../services/api";
import { sendJobApplicationEmail } from "../services/emailService";

const RESUME_STORAGE_KEY = "uploadedResume";
const ACCEPTED_TYPES = [".pdf", ".doc", ".docx", ".txt"];

function formatFileSize(bytes) {
  if (!bytes && bytes !== 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getSavedResume() {
  try {
    const raw = localStorage.getItem(RESUME_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

async function extractReadableResumeText(file) {
  try {
    if (file.name.toLowerCase().endsWith(".txt")) {
      return await file.text();
    }
    const buffer = await file.arrayBuffer();
    const decoder = new TextDecoder("utf-8", { fatal: false });
    const raw = decoder.decode(buffer);
    // Keep readable words and common tech symbols (+, #, ., @) from PDF/DOCX streams
    const tokens = raw.match(/[A-Za-z0-9+#.@/\-]{2,}/g) || [];
    return `${file.name} ${tokens.slice(0, 1500).join(" ")}`;
  } catch {
    return file.name;
  }
}

function UploadResume() {
  const fileInputRef = useRef(null);
  const initialSaved = getSavedResume();
  const [selectedFile, setSelectedFile] = useState(null);
  const [savedResume, setSavedResume] = useState(initialSaved);
  const [analysis, setAnalysis] = useState(initialSaved?.analysis || null);
  const [suitableJobs, setSuitableJobs] = useState(initialSaved?.suitableJobs || []);
  const [targetRole, setTargetRole] = useState("Software Engineer");
  const [resumeUrl, setResumeUrl] = useState("");
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [applyingJobId, setApplyingJobId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const openFolderPicker = () => {
    setError("");
    fileInputRef.current?.click();
  };

  const validateAndSelectFile = (file) => {
    if (!file) return;
    setError("");
    setMessage("");

    const lowerName = file.name.toLowerCase();
    const isAllowed = ACCEPTED_TYPES.some((ext) => lowerName.endsWith(ext));
    if (!isAllowed) {
      setError("Please select a PDF, DOC, DOCX, or TXT file from your folder.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("File is larger than 5 MB. Please choose a smaller resume file.");
      return;
    }

    setSelectedFile(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    validateAndSelectFile(file);
    e.target.value = "";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    validateAndSelectFile(file);
  };

  const readFileAsDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Could not read file."));
      reader.readAsDataURL(file);
    });

  const runAnalysisForResume = async (resumeText, fileName) => {
    const aiResult = await aiService.analyzeResume({
      resumeText,
      fileName,
      targetRole,
    });

    const skillsList = aiResult.detectedSkills || aiResult.matchingSkills || ["React", "Java", "SQL"];
    let matchedJobs = aiResult.suitableJobs;
    if (!Array.isArray(matchedJobs) || matchedJobs.length === 0) {
      matchedJobs = await aiService.getJobRecommendations(skillsList.join(", "));
    }

    return { aiResult, matchedJobs: Array.isArray(matchedJobs) ? matchedJobs : [], skillsList };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!selectedFile && !resumeUrl.trim()) {
      setError("Please choose a resume file from your folder or enter a Resume URL.");
      return;
    }

    try {
      setLoading(true);
      setUploadProgress(25);

      let resumeRecord;
      let profileResumeValue;
      let extractedText = "";

      if (selectedFile) {
        let dataUrl = null;
        if (selectedFile.size <= 2 * 1024 * 1024) {
          dataUrl = await readFileAsDataUrl(selectedFile);
        }
        extractedText = await extractReadableResumeText(selectedFile);
        setUploadProgress(55);

        resumeRecord = {
          fileName: selectedFile.name,
          fileSize: selectedFile.size,
          fileType: selectedFile.type || selectedFile.name.split(".").pop()?.toUpperCase(),
          uploadedAt: new Date().toLocaleString(),
          dataUrl,
          extractedText: extractedText.slice(0, 4000),
          source: "file",
        };
        profileResumeValue = `file://${selectedFile.name}`;
      } else {
        setUploadProgress(55);
        const cleanUrl = resumeUrl.trim();
        extractedText = `${cleanUrl} ${targetRole}`;
        resumeRecord = {
          fileName: cleanUrl.split("/").pop() || "External Resume Link",
          url: cleanUrl,
          uploadedAt: new Date().toLocaleString(),
          extractedText,
          source: "url",
        };
        profileResumeValue = cleanUrl;
      }

      // Run automatic ATS & suitable job analysis right after upload
      setUploadProgress(80);
      const { aiResult, matchedJobs, skillsList } = await runAnalysisForResume(
        extractedText,
        resumeRecord.fileName
      );

      resumeRecord.analysis = aiResult;
      resumeRecord.suitableJobs = matchedJobs;

      if (localStorage.getItem("token")) {
        try {
          await studentService.updateProfile({
            resumeUrl: profileResumeValue,
            resumeName: resumeRecord.fileName,
            skills: skillsList.join(", "),
          });
        } catch {
          // Continue even if visitor is not logged in
        }
      }

      localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(resumeRecord));
      setUploadProgress(100);
      setSavedResume(resumeRecord);
      setAnalysis(aiResult);
      setSuitableJobs(matchedJobs);
      setSelectedFile(null);
      setResumeUrl("");
      setMessage(
        `✅ "${resumeRecord.fileName}" uploaded! ATS Score: ${aiResult.atsScore}% — ${matchedJobs.length} suitable jobs found below.`
      );
    } catch (err) {
      setError(err.message || "Failed to upload and analyze resume.");
      setUploadProgress(0);
    } finally {
      setLoading(false);
    }
  };

  const handleReAnalyze = async () => {
    if (!savedResume) return;
    try {
      setLoading(true);
      setError("");
      const text = savedResume.extractedText || savedResume.fileName;
      const { aiResult, matchedJobs } = await runAnalysisForResume(text, savedResume.fileName);
      const updated = { ...savedResume, analysis: aiResult, suitableJobs: matchedJobs };
      localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(updated));
      setSavedResume(updated);
      setAnalysis(aiResult);
      setSuitableJobs(matchedJobs);
      setMessage(`✨ Resume re-analyzed for "${targetRole}"! Updated ATS Score: ${aiResult.atsScore}%`);
    } catch (err) {
      setError(err.message || "Re-analysis failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickApply = async (job) => {
    try {
      setApplyingJobId(job.id);
      await studentService.applyToJob(job.id);
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const mailRes = await sendJobApplicationEmail({ user, job });
      setMessage(
        mailRes.emailSent
          ? `🎉 Applied to ${job.company} (${job.title})! Confirmation email sent to ${user.email || "your Gmail"}.`
          : `🎉 Applied to ${job.company} (${job.title})! Track it in your Student Dashboard.`
      );
    } catch (err) {
      setError(err.message || "Failed to apply.");
    } finally {
      setApplyingJobId(null);
    }
  };

  const handleRemoveSaved = async () => {
    localStorage.removeItem(RESUME_STORAGE_KEY);
    setSavedResume(null);
    setAnalysis(null);
    setSuitableJobs([]);
    setSelectedFile(null);
    setUploadProgress(0);
    setMessage("Saved resume cleared. You can upload a new one anytime.");
    if (localStorage.getItem("token")) {
      try {
        await studentService.updateProfile({ resumeUrl: "", resumeName: "" });
      } catch {
        // Ignore if offline
      }
    }
  };

  const atsScore = analysis?.atsScore ?? 0;
  const overallScore = analysis?.overallScore ?? atsScore;
  const detectedSkills = analysis?.detectedSkills || analysis?.matchingSkills || [];
  const missingSkills = analysis?.missingSkills || [];

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-4xl space-y-6 animate-fade-in-up">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl text-blue-700 animate-float-slow">
                📂
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Upload Resume &amp; AI ATS Check
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Upload from your folders to automatically calculate your ATS score and find the best matching jobs.
                </p>
              </div>
            </div>
            <Link
              to="/student-dashboard"
              className="self-start sm:self-auto rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
            >
              ← Dashboard
            </Link>
          </div>

          {message && (
            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800 animate-slide-down">
              {message}
            </div>
          )}

          {error && (
            <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-800 animate-slide-down">
              ⚠️ {error}
            </div>
          )}

          {/* Active Saved Resume Card */}
          {savedResume && (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-scale-pop">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-lg">
                  📄
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-emerald-900 truncate">
                    Active Resume: {savedResume.fileName}
                  </p>
                  <p className="text-[11px] text-emerald-700">
                    {savedResume.fileSize ? `${formatFileSize(savedResume.fileSize)} • ` : ""}
                    Uploaded {savedResume.uploadedAt}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {savedResume.dataUrl && (
                  <a
                    href={savedResume.dataUrl}
                    download={savedResume.fileName}
                    className="rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition"
                  >
                    ⬇ Download
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleReAnalyze}
                  disabled={loading}
                  className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700 transition disabled:opacity-50"
                >
                  ⚡ Check ATS Score
                </button>
                <button
                  type="button"
                  onClick={handleRemoveSaved}
                  className="rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50 transition"
                >
                  Remove
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                Target Role for ATS Scoring
              </label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. Full Stack Developer, Java Engineer, Frontend Developer"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileChange}
              className="hidden"
            />

            {/* Clickable Drag & Drop Folder Zone */}
            <div
              role="button"
              tabIndex={0}
              onClick={openFolderPicker}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") openFolderPicker();
              }}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-300 ${
                isDragging
                  ? "border-blue-600 bg-blue-50 scale-[1.01] shadow-md"
                  : selectedFile
                  ? "border-indigo-400 bg-indigo-50/50"
                  : "border-slate-300 bg-slate-50/70 hover:border-blue-500 hover:bg-blue-50/40"
              }`}
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm text-3xl">
                {selectedFile ? "📑" : "📁"}
              </div>

              {selectedFile ? (
                <div className="mt-3 space-y-1 animate-scale-pop">
                  <p className="text-sm font-extrabold text-indigo-900">{selectedFile.name}</p>
                  <p className="text-xs font-semibold text-indigo-600">
                    {formatFileSize(selectedFile.size)} • Ready to upload &amp; analyze
                  </p>
                  <p className="pt-1 text-[11px] text-slate-500">
                    Click here to choose a different file from your folders
                  </p>
                </div>
              ) : (
                <div className="mt-3 space-y-2">
                  <p className="text-sm font-bold text-slate-800">
                    Click to open folders &amp; select your resume
                  </p>
                  <p className="text-xs text-slate-500">
                    or drag and drop here • PDF, DOC, DOCX, TXT (Max 5 MB)
                  </p>
                  <span className="mt-2 inline-block rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-blue-700 transition">
                    📂 Browse Computer / Phone Folders
                  </span>
                </div>
              )}
            </div>

            {uploadProgress > 0 && (
              <div className="space-y-1 animate-slide-down">
                <div className="flex justify-between text-[11px] font-bold text-slate-600">
                  <span>{uploadProgress === 100 ? "Uploaded & Analyzed!" : "Uploading & Calculating ATS Score..."}</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-500"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowUrlInput((prev) => !prev)}
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                {showUrlInput ? "▲ Hide Resume URL option" : "🔗 Or paste an online Resume URL instead"}
              </button>

              {showUrlInput && (
                <div className="mt-3 animate-slide-down">
                  <input
                    type="url"
                    value={resumeUrl}
                    onChange={(e) => {
                      setResumeUrl(e.target.value);
                      if (e.target.value) setSelectedFile(null);
                    }}
                    placeholder="https://drive.google.com/my-resume.pdf"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || (!selectedFile && !resumeUrl.trim())}
              className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md hover:from-blue-700 hover:to-indigo-700 hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {loading ? "Uploading & Analyzing Resume..." : "🚀 Upload, Get ATS Score & Find Suitable Jobs"}
            </button>
          </form>
        </div>

        {/* Automatic ATS Analysis + Suitable Jobs Results */}
        {analysis && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-md space-y-6 animate-fade-in-up">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                📊 Resume ATS Score &amp; AI Analysis
              </h2>
              <p className="mt-1 text-xs text-slate-600">{analysis.summary}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-indigo-800">ATS Compatibility Score</span>
                  <span className="text-2xl font-extrabold text-indigo-700">{atsScore}%</span>
                </div>
                <div className="mt-2 h-2.5 w-full rounded-full bg-indigo-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all duration-700"
                    style={{ width: `${atsScore}%` }}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-emerald-800">Overall Profile Match</span>
                  <span className="text-2xl font-extrabold text-emerald-700">{overallScore}%</span>
                </div>
                <div className="mt-2 h-2.5 w-full rounded-full bg-emerald-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all duration-700"
                    style={{ width: `${overallScore}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  ✅ Detected Skills ({detectedSkills.length})
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {detectedSkills.map((skill, idx) => (
                    <span key={idx} className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-rose-700">
                  ⚠️ Missing Recommended Keywords
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {missingSkills.length === 0 ? (
                    <span className="text-xs text-slate-500">Great coverage!</span>
                  ) : (
                    missingSkills.map((skill, idx) => (
                      <span key={idx} className="rounded-full bg-rose-100 px-2.5 py-1 text-xs font-semibold text-rose-800">
                        + {skill}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>

            {Array.isArray(analysis.suggestions) && analysis.suggestions.length > 0 && (
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  💡 ATS Improvement Tips
                </h3>
                <ul className="mt-2 space-y-1 text-xs text-slate-700">
                  {analysis.suggestions.map((tip, idx) => (
                    <li key={idx}>• {tip}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Suitable Jobs for Candidate */}
            <div className="pt-2 border-t border-slate-100 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-slate-900">
                  🎯 Most Suitable Jobs for You ({suitableJobs.length})
                </h3>
                <Link to="/jobs" className="text-xs font-bold text-blue-600 hover:underline">
                  View All Jobs →
                </Link>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {suitableJobs.map((item, idx) => {
                  const job = item.job || item;
                  const matchPct = item.matchPercentage ?? item.matchScore ?? 85;
                  return (
                    <div
                      key={job.id || idx}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between gap-3 hover:border-indigo-300 hover:shadow-sm transition"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-extrabold text-slate-900 text-sm">{job.title}</h4>
                            <p className="text-xs font-bold text-blue-600">
                              {job.company} • {job.location}
                            </p>
                          </div>
                          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800 shrink-0">
                            {matchPct}% Fit
                          </span>
                        </div>
                        <p className="mt-2 text-xs text-slate-600">{item.fitReason || job.description}</p>
                        {job.salary && (
                          <p className="mt-1.5 text-xs font-bold text-slate-800">💰 {job.salary}</p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleQuickApply(job)}
                        disabled={applyingJobId === job.id}
                        className="w-full rounded-lg bg-blue-600 py-2 text-xs font-bold text-white hover:bg-blue-700 transition disabled:opacity-50"
                      >
                        {applyingJobId === job.id ? "Applying..." : "🚀 Apply Now"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default UploadResume;
