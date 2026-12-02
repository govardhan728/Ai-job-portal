import { useState } from "react";
import { Link } from "react-router-dom";
import { recruiterService } from "../services/api.js";

export default function PostJob() {
  const [form, setForm] = useState({ title: "", company: "", location: "", salary: "", description: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    if (!form.title.trim() || !form.company.trim()) {
      setError("Please provide at least a job title and company name.");
      return;
    }

    try {
      setLoading(true);
      await recruiterService.createJob(form);
      setMessage("✅ Job posted successfully! Candidates can now view and apply to it.");
      setForm({ title: "", company: "", location: "", salary: "", description: "" });
    } catch (err) {
      setError(err.message || "Failed to post job.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm animate-fade-in-up">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">➕ Post a New Job</h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">Create a new opportunity for students and applicants.</p>
          </div>
          <Link
            to="/recruiter-dashboard"
            className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
          >
            ← Dashboard
          </Link>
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

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Job title (e.g. React Developer)" required />
          <input className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Company name" required />
          <input className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Location (e.g. Remote / Bangalore)" />
          <input className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} placeholder="Salary range" />
          <textarea className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500" rows="4" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Job description and required skills (e.g. React, Java, SQL)" />
          <button
            disabled={loading}
            className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-bold text-white shadow hover:from-blue-700 hover:to-indigo-700 transition disabled:opacity-50"
            type="submit"
          >
            {loading ? "Posting..." : "🚀 Post Job"}
          </button>
        </form>
      </div>
    </div>
  );
}
