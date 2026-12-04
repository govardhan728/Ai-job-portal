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
    color: "bg-blue-50 border-blue-200 text-blue-800",
  },
  {
    key: "Big 4",
    title: "Big 4 Consulting",
    companies: "EY • Deloitte • PwC • KPMG",
    icon: "🏛️",
    badge: "High Hiring",
    color: "bg-amber-50 border-amber-200 text-amber-800",
  },
  {
    key: "Product",
    title: "Product-Based Tech",
    companies: "OpenAI Partner • Adobe • SaaS Leaders",
    icon: "🚀",
    badge: "High CTC",
    color: "bg-indigo-50 border-indigo-200 text-indigo-800",
  },
  {
    key: "Service",
    title: "Service-Based IT",
    companies: "Infosys • TCS • Off-Campus Drives",
    icon: "💻",
    badge: "Fresher Friendly",
    color: "bg-emerald-50 border-emerald-200 text-emerald-800",
  },
  {
    key: "Startup",
    title: "High-Growth Startups",
    companies: "Razorpay • Fintech • AI Labs",
    icon: "⚡",
    badge: "Fast Growth",
    color: "bg-purple-50 border-purple-200 text-purple-800",
  },
  {
    key: "Internship",
    title: "Internships & Freshers",
    companies: "2025 / 2026 Batches • Paid Roles",
    icon: "🎓",
    badge: "Paid Interns",
    color: "bg-teal-50 border-teal-200 text-teal-800",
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
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section with Search Bar + Quick Filters */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 py-16 md:py-20 text-white">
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
          <form onSubmit={handleHeroSearch} className="mx-auto mt-8 flex max-w-2xl flex-col sm:flex-row gap-2.5 rounded-2xl bg-white p-2 shadow-2xl">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search role, skill (Java, React, AI), or company (EY, Google)..."
              className="flex-1 rounded-xl px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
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
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-start gap-3.5"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 font-extrabold text-blue-700">1</span>
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">Find Your Job</h3>
              <p className="mt-0.5 text-xs text-slate-600">Browse Fortune 500, Big 4, Product, Service &amp; Internship openings.</p>
            </div>
          </Link>

          <Link
            to="/ats-checker"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-start gap-3.5"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 font-extrabold text-indigo-700">2</span>
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">Check &amp; Tailor Resume</h3>
              <p className="mt-0.5 text-xs text-slate-600">Upload from folder to get your ATS score &amp; matched jobs automatically.</p>
            </div>
          </Link>

          <Link
            to="/job-tracker"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-start gap-3.5"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 font-extrabold text-emerald-700">3</span>
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">Apply &amp; Track</h3>
              <p className="mt-0.5 text-xs text-slate-600">Apply in 1 click, get Gmail confirmation alerts, and track every stage.</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Browse by Company Type */}
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Browse by Company Type</h2>
            <p className="mt-1 text-sm text-slate-600">Jump straight into verified openings categorized by sector &amp; company tier</p>
          </div>
          <Link to="/jobs" className="text-xs font-bold text-blue-600 hover:underline">
            Explore All Categories →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMPANY_CATEGORIES.map((cat, idx) => (
            <Link
              key={cat.key}
              to={cat.isTypeFilter ? `/jobs?type=${encodeURIComponent(cat.key)}` : `/jobs?category=${encodeURIComponent(cat.key)}`}
              style={{ animationDelay: `${idx * 60}ms` }}
              className="animate-fade-in-up rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-blue-300 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-2xl">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">{cat.title}</h3>
                  <p className="mt-1 text-xs text-slate-500">{cat.companies}</p>
                </div>
              </div>
              <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold shrink-0 ${cat.color}`}>
                {cat.badge}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Openings Feed */}
      <section className="bg-white border-y border-slate-200 py-14">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Latest Verified Openings</h2>
              <p className="mt-1 text-sm text-slate-600">Fresh roles from Big 4, Fortune 500, Product startups &amp; off-campus drives</p>
            </div>
            <Link to="/jobs" className="text-xs font-bold text-blue-600 hover:underline">
              View All {latestJobs.length}+ Jobs →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {latestJobs.map((job) => (
              <div
                key={job.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-5 hover:bg-white hover:border-indigo-300 hover:shadow-md transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold text-indigo-700 border border-indigo-200">
                      {job.category || "Featured"}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {job.postedAgo || "Recently"}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-extrabold text-slate-900 line-clamp-1">{job.title}</h3>
                  <p className="text-xs font-bold text-blue-600 mt-0.5">{job.company}</p>
                  <p className="mt-2 text-xs text-slate-500">
                    📍 {job.location} • 💼 {job.jobType || "Full-Time"}
                  </p>
                  {job.salary && (
                    <p className="mt-2 text-xs font-extrabold text-slate-800">💰 {job.salary}</p>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200/70 flex items-center gap-2">
                  <Link
                    to={`/job/${job.id}`}
                    className="flex-1 rounded-lg bg-blue-600 py-2 text-center text-xs font-bold text-white hover:bg-blue-700 transition"
                  >
                    View &amp; Apply →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Tools & Interview Prep Section */}
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Built-In Career Tools &amp; Guides</h2>
          <p className="mt-2 text-sm text-slate-600">Everything you need to clear ATS screening, prepare for interviews, and land offers</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Link
            to="/ats-checker"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl text-blue-700">📄</div>
            <h3 className="mt-4 text-base font-extrabold text-slate-900">Free ATS Checker</h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              Upload your PDF/Word resume to get an instant ATS score, keyword gaps, and matching jobs.
            </p>
          </Link>

          <Link
            to="/job-tracker"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-2xl text-indigo-700">📌</div>
            <h3 className="mt-4 text-base font-extrabold text-slate-900">Job Tracker</h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              Organize portal applications and external off-campus applications from Applied to Offer.
            </p>
          </Link>

          <Link
            to="/interview-prep"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-2xl text-emerald-700">📚</div>
            <h3 className="mt-4 text-base font-extrabold text-slate-900">Interview Prep</h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              Company-wise questions (EY, Google, Infosys), tech roadmaps &amp; 1-page resume rules.
            </p>
          </Link>

          <Link
            to="/login"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-2xl text-purple-700">🏢</div>
            <h3 className="mt-4 text-base font-extrabold text-slate-900">Recruiter Portal</h3>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              Hiring? Sign in to post new jobs, manage listings, and shortlist applicants by ATS score.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
