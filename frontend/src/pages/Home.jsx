import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { jobService, FALLBACK_JOBS } from "../services/api.js";

const COMPANY_CATEGORIES = [
  {
    key: "Fortune 500",
    title: "Fortune 500 Giants",
    companies: "Google • Microsoft • Amazon • Adobe",
    icon: "🌐",
    badge: "Top Tier",
    badgeColor: "bg-blue-500/15 text-blue-600 dark:text-blue-300 border-blue-400/30",
    accentBorder: "border-t-4 border-t-blue-500",
  },
  {
    key: "Big 4",
    title: "Big 4 Consulting",
    companies: "EY • Deloitte • PwC • KPMG",
    icon: "🏛️",
    badge: "High Hiring",
    badgeColor: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-400/30",
    accentBorder: "border-t-4 border-t-amber-500",
  },
  {
    key: "Product",
    title: "Product-Based Tech",
    companies: "OpenAI Partner • Adobe • SaaS Leaders",
    icon: "🚀",
    badge: "High CTC",
    badgeColor: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-400/30",
    accentBorder: "border-t-4 border-t-indigo-500",
  },
  {
    key: "Service",
    title: "Service-Based IT",
    companies: "Infosys • TCS • Off-Campus Drives",
    icon: "💻",
    badge: "Fresher Friendly",
    badgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-400/30",
    accentBorder: "border-t-4 border-t-emerald-500",
  },
  {
    key: "Startup",
    title: "High-Growth Startups",
    companies: "Razorpay • Fintech • AI Labs",
    icon: "⚡",
    badge: "Fast Growth",
    badgeColor: "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-400/30",
    accentBorder: "border-t-4 border-t-purple-500",
  },
  {
    key: "Internship",
    title: "Internships & Freshers",
    companies: "2025 / 2026 Batches • Paid Roles",
    icon: "🎓",
    badge: "Paid Interns",
    badgeColor: "bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-400/30",
    accentBorder: "border-t-4 border-t-teal-500",
    isTypeFilter: true,
  },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [latestJobs, setLatestJobs] = useState(FALLBACK_JOBS.slice(0, 6));
  const navigate = useNavigate();

  useEffect(() => {
    const loadLatest = async () => {
      try {
        const data = await jobService.getAllJobs();
        if (Array.isArray(data) && data.length > 0) {
          setLatestJobs(data.slice(0, 6));
        }
      } catch {
        // fallback already set
      }
    };
    loadLatest();
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/jobs?q=${encodeURIComponent(q)}` : "/jobs");
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-800 via-indigo-900 to-slate-950 py-16 md:py-20 text-white">
        <div className="mx-auto max-w-6xl px-6 text-center animate-fade-in-up">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-blue-200 backdrop-blur-md animate-float-slow">
            ✨ AI Job Portal • Verified Jobs, ATS Checker &amp; Job Tracker
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Smart AI Job Portal &amp; Career Assistant
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-blue-100">
            Discover Fortune 500, Big 4, Product &amp; Startup openings, check your resume ATS score in seconds, apply with instant Gmail notifications, and track every application.
          </p>

          {/* Search Form */}
          <form onSubmit={handleHeroSearch} className="hero-search-box mx-auto mt-8 flex max-w-2xl flex-col sm:flex-row gap-2.5 rounded-2xl bg-white p-2 shadow-2xl">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search role, skill (Java, React, AI), or company (EY, Google)..."
              className="flex-1 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-slate-100 outline-none placeholder:text-slate-400"
            />
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow hover:from-blue-700 hover:to-indigo-700 transition"
            >
              🔍 Find Jobs
            </button>
          </form>

          {/* Quick Search Tags */}
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs">
            <span className="text-blue-200 font-semibold py-1">Trending:</span>
            {["EY", "Big 4", "Internship", "Java", "React", "AI"].map((tag) => (
              <Link
                key={tag}
                to={tag === "Big 4" ? "/jobs?category=Big%204" : tag === "Internship" ? "/jobs?type=Internship" : `/jobs?q=${encodeURIComponent(tag)}`}
                className="rounded-full bg-white/10 px-3 py-1 font-semibold text-white hover:bg-white/20 transition"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Career Journey Strip */}
      <section className="mx-auto max-w-6xl px-6 -mt-8 relative z-10">
        <div className="grid gap-4 md:grid-cols-3">
          <Link
            to="/jobs"
            className="rounded-2xl border border-blue-200/70 dark:border-blue-500/30 bg-white dark:bg-slate-900 p-5 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-start gap-3.5"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 font-extrabold text-white shadow-sm">1</span>
            <div>
              <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">Find Your Job</h3>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">Browse Fortune 500, Big 4, Product, Service &amp; Internship openings.</p>
            </div>
          </Link>

          <Link
            to="/ats-checker"
            className="rounded-2xl border border-indigo-200/70 dark:border-indigo-500/30 bg-white dark:bg-slate-900 p-5 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-start gap-3.5"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 font-extrabold text-white shadow-sm">2</span>
            <div>
              <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">Check &amp; Tailor Resume</h3>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">Upload from folder to get your ATS score &amp; matched jobs automatically.</p>
            </div>
          </Link>

          <Link
            to="/job-tracker"
            className="rounded-2xl border border-emerald-200/70 dark:border-emerald-500/30 bg-white dark:bg-slate-900 p-5 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-start gap-3.5"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 font-extrabold text-white shadow-sm">3</span>
            <div>
              <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">Apply &amp; Track</h3>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">Apply in 1 click, get Gmail confirmation alerts, and track every stage.</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Browse by Company Type */}
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Browse by Company Type</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Jump straight into verified openings categorized by sector &amp; company tier</p>
          </div>
          <Link to="/jobs" className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline">
            Explore All Categories →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMPANY_CATEGORIES.map((cat, idx) => (
            <Link
              key={cat.key}
              to={cat.isTypeFilter ? `/jobs?type=${encodeURIComponent(cat.key)}` : `/jobs?category=${encodeURIComponent(cat.key)}`}
              style={{ animationDelay: `${idx * 60}ms` }}
              className={`animate-fade-in-up rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-start justify-between gap-3 ${cat.accentBorder}`}
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-2xl">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 dark:text-white text-base">{cat.title}</h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{cat.companies}</p>
                </div>
              </div>
              <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold shrink-0 ${cat.badgeColor}`}>
                {cat.badge}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Openings Feed */}
      <section className="bg-gradient-to-b from-blue-50/80 via-indigo-50/50 to-slate-100 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-950 border-y border-indigo-100 dark:border-slate-800 py-14">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Latest Verified Openings</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Fresh roles from Big 4, Fortune 500, Product startups &amp; off-campus drives</p>
            </div>
            <Link to="/jobs" className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline">
              View All {latestJobs.length}+ Jobs →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {latestJobs.map((job) => (
              <div
                key={job.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-5 shadow-sm hover:border-indigo-400 hover:shadow-lg transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-indigo-50 dark:bg-indigo-500/20 px-2.5 py-0.5 text-[10px] font-bold text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30">
                      {job.category || "Featured"}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {job.postedAgo || "Recently"}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white line-clamp-1">{job.title}</h3>
                  <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mt-0.5">{job.company}</p>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    📍 {job.location} • 💼 {job.jobType || "Full-Time"}
                  </p>
                  {job.salary && (
                    <p className="mt-2 text-xs font-extrabold text-emerald-700 dark:text-emerald-400">💰 {job.salary}</p>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center gap-2">
                  <Link
                    to={`/job/${job.id}`}
                    className="flex-1 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 py-2 text-center text-xs font-bold text-white hover:from-blue-700 hover:to-indigo-700 transition"
                  >
                    View &amp; Apply →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rich Dark Gradient Bottom Tools Band (Eliminates Plain White Bottom) */}
      <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 text-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <span className="inline-block rounded-full bg-blue-500/20 border border-blue-400/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-200">
              ⚡ Career Toolkit
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white">Built-In Career Tools &amp; Guides</h2>
            <p className="mt-2 text-sm text-blue-200/80">Everything you need to clear ATS screening, prepare for interviews, and land offers</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Link
              to="/ats-checker"
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 hover:bg-white/10 hover:border-blue-400/50 hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20 text-2xl text-blue-300">📄</div>
              <h3 className="mt-4 text-base font-extrabold text-white">Free ATS Checker</h3>
              <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                Upload your PDF/Word resume to get an instant ATS score, keyword gaps, and matching jobs.
              </p>
            </Link>

            <Link
              to="/job-tracker"
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 hover:bg-white/10 hover:border-indigo-400/50 hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/20 text-2xl text-indigo-300">📌</div>
              <h3 className="mt-4 text-base font-extrabold text-white">Job Tracker</h3>
              <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                Organize portal applications and external off-campus applications from Applied to Offer.
              </p>
            </Link>

            <Link
              to="/interview-prep"
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 hover:bg-white/10 hover:border-emerald-400/50 hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20 text-2xl text-emerald-300">📚</div>
              <h3 className="mt-4 text-base font-extrabold text-white">Interview Prep</h3>
              <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                Company-wise questions (EY, Google, Infosys), tech roadmaps &amp; 1-page resume rules.
              </p>
            </Link>

            <Link
              to="/login"
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 hover:bg-white/10 hover:border-purple-400/50 hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20 text-2xl text-purple-300">🏢</div>
              <h3 className="mt-4 text-base font-extrabold text-white">Recruiter Portal</h3>
              <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                Hiring? Sign in to post new jobs, manage listings, and shortlist applicants by ATS score.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
