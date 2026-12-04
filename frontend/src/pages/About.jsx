import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-4xl space-y-6 animate-fade-in-up">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-4">
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 border border-blue-200">
            About AI Job Portal
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900">
            Connecting Talent with Verified Roles Using AI
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            <strong>AI Job Portal</strong> helps students, freshers, and experienced developers discover roles across
            Fortune 500 giants, Big 4 consulting firms, product startups, and IT leaders—while empowering recruiters
            to post openings and evaluate candidates with built-in ATS scoring.
          </p>

          <div className="grid gap-4 pt-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-lg font-extrabold text-blue-700">⚡ ATS Studio</p>
              <p className="mt-1 text-xs text-slate-600">Instant folder-upload resume scoring and skill-gap matching.</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-lg font-extrabold text-indigo-700">📌 Job Tracker</p>
              <p className="mt-1 text-xs text-slate-600">Track both portal and external career-page applications cleanly.</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-lg font-extrabold text-emerald-700">🏢 Dual Portals</p>
              <p className="mt-1 text-xs text-slate-600">Dedicated workflows for both Students and Recruiters.</p>
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <Link to="/jobs" className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700 transition">
              Browse Jobs
            </Link>
            <Link to="/ats-checker" className="rounded-xl border border-slate-300 px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 transition">
              Try ATS Checker
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
