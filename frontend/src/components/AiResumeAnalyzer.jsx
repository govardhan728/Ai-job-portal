import React, { useRef, useState } from "react";
import { aiService } from "../services/api.js";

export default function AiResumeAnalyzer() {
  const fileRef = useRef(null);
  const [resumeText, setResumeText] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("uploadedResume") || "null");
      return saved?.extractedText || "";
    } catch {
      return "";
    }
  });
  const [uploadedFileName, setUploadedFileName] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("uploadedResume") || "null");
      return saved?.fileName || "";
    } catch {
      return "";
    }
  });
  const [targetRole, setTargetRole] = useState("Software Engineer");
  const [analysis, setAnalysis] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("uploadedResume") || "null");
      return saved?.analysis || null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFilePick = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploadedFileName(file.name);
    try {
      if (file.name.toLowerCase().endsWith(".txt")) {
        setResumeText(await file.text());
      } else {
        const buffer = await file.arrayBuffer();
        const raw = new TextDecoder("utf-8", { fatal: false }).decode(buffer);
        const tokens = raw.match(/[A-Za-z0-9+#.@/\-]{2,}/g) || [];
        setResumeText(`${file.name} ${tokens.slice(0, 1500).join(" ")}`);
      }
    } catch {
      setResumeText(file.name);
    }
    e.target.value = "";
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!resumeText.trim() && !uploadedFileName) return;

    setLoading(true);
    setError(null);

    try {
      const res = await aiService.analyzeResume({
        resumeText: resumeText || uploadedFileName,
        fileName: uploadedFileName,
        targetRole,
      });
      setAnalysis(res);
    } catch (err) {
      setError(err.message || "Failed to analyze resume.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
          ✨
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900">AI Resume Analyzer & ATS Checker</h2>
          <p className="text-xs text-slate-500">Get instant AI scoring, detected tech skills, missing keywords, and ATS optimization advice.</p>
        </div>
      </div>

      <form onSubmit={handleAnalyze} className="mt-6 space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">Target Job Role</label>
          <input
            type="text"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            placeholder="e.g. Full Stack Java Developer"
            required
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
              Upload Resume File or Paste Resume Text
            </label>
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFilePick}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold text-blue-700 hover:bg-blue-100 transition"
            >
              📂 Choose from Folder {uploadedFileName ? `(${uploadedFileName})` : ""}
            </button>
          </div>
          <textarea
            rows="6"
            className="mt-1 w-full rounded-lg border border-slate-300 p-3 text-sm focus:border-blue-500 focus:outline-none"
            placeholder="Paste your resume content, or click 'Choose from Folder' above..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading || !resumeText.trim()}
          className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 py-2.5 text-sm font-semibold text-white shadow transition hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50"
        >
          {loading ? "Analyzing Resume with AI..." : "⚡ Run AI Resume Analysis"}
        </button>
      </form>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      {analysis && (
        <div className="mt-6 border-t border-slate-200 pt-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
              <span className="text-xs font-bold uppercase text-emerald-800">Overall Match Score</span>
              <div className="mt-1 text-3xl font-extrabold text-emerald-600">{analysis.overallScore}%</div>
            </div>
            <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-center">
              <span className="text-xs font-bold uppercase text-indigo-800">ATS Readability</span>
              <div className="mt-1 text-3xl font-extrabold text-indigo-600">{analysis.atsScore}%</div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900">Summary & Verdict</h3>
            <p className="mt-1 text-sm text-slate-600">{analysis.summary}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700">✅ Detected Skills ({analysis.detectedSkills?.length || 0})</h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {analysis.detectedSkills?.map((skill, idx) => (
                  <span key={idx} className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-rose-700">⚠️ Missing Recommended Skills</h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {analysis.missingSkills?.map((skill, idx) => (
                  <span key={idx} className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-800">
                    + {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">🚀 AI Improvement Suggestions</h4>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
              {analysis.suggestions?.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
