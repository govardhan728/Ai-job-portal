import { useState } from "react";
import { Link } from "react-router-dom";

const COMPANY_PREP = [
  {
    id: "big4",
    label: "Big 4 (EY, Deloitte, PwC, KPMG)",
    rounds: "1. Aptitude + Coding  •  2. Technical (Java/SQL/Cloud)  •  3. Case + HR",
    questions: [
      {
        q: "Design a REST API in Spring Boot for tracking client project deliverables.",
        tip: "Cover controller -> service -> repository layering, DTO validation, HTTP status codes, and JWT security.",
      },
      {
        q: "SQL: Find the second highest salary in each department.",
        tip: "Explain DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) or a correlated subquery.",
      },
      {
        q: "How do you handle a sudden requirement change close to a client demo?",
        tip: "Use the STAR method: clarify impact, reprioritize scope with stakeholders, and deliver core working features.",
      },
    ],
  },
  {
    id: "product",
    label: "Product & Fortune 500 (Google, Microsoft, Amazon)",
    rounds: "1. DSA Online Assessment  •  2. 2-3 Coding & System Design  •  3. Hiring Manager",
    questions: [
      {
        q: "Optimize state and rendering performance in a large React dashboard.",
        tip: "Discuss memoization (React.memo, useMemo), list virtualization, code splitting, and debounced search.",
      },
      {
        q: "How would you design a scalable job recommendation & notification service?",
        tip: "Mention indexing job skills, async message queues for emails, caching hot searches, and rate limiting.",
      },
      {
        q: "Explain Time & Space complexity trade-offs in HashMap vs TreeMap / Trie for prefix job search.",
        tip: "Compare O(1) exact lookup with O(L) prefix autocomplete using a Trie.",
      },
    ],
  },
  {
    id: "service",
    label: "Service & Off-Campus Drives (Infosys, TCS, Wipro)",
    rounds: "1. Quantitative + Logical + Pseudocode  •  2. Technical  •  3. HR",
    questions: [
      {
        q: "Explain OOP pillars (Encapsulation, Inheritance, Polymorphism, Abstraction) with Java examples.",
        tip: "Give real project examples like PaymentProcessor interface vs concrete implementations.",
      },
      {
        q: "Difference between Inner Join, Left Join, and UNION in SQL.",
        tip: "State clearly how NULL rows and duplicate elimination differ between UNION and UNION ALL.",
      },
      {
        q: "Walk me through your final-year or capstone project architecture.",
        tip: "Highlight your exact role, stack (React + Spring Boot + AI), and challenges solved.",
      },
    ],
  },
];

const ROADMAPS = [
  {
    title: "Java Full Stack Developer",
    badge: "Most Popular",
    steps: ["Core Java & OOP + Collections", "SQL & MySQL Schema Design", "Spring Boot + REST APIs + JWT", "React + Tailwind CSS Frontend", "Docker & Cloud Deployment"],
  },
  {
    title: "Frontend & UI Engineer",
    badge: "High Demand",
    steps: ["Semantic HTML5 & Modern CSS / Tailwind", "JavaScript ES6+ & Async/Await", "React Hooks, Router & State", "TypeScript & Testing", "Performance & Accessibility"],
  },
  {
    title: "AI & Data Engineer",
    badge: "Trending",
    steps: ["Python, Pandas & NumPy", "SQL Analytics & Joins", "Machine Learning Foundations", "LLM APIs & Prompt Engineering", "End-to-End AI Web Integration"],
  },
];

const RESUME_CHECKLIST = [
  "Use a clean single-column layout so ATS parsers read every line accurately.",
  "Mirror exact job-description keywords (e.g., React, Spring Boot, REST APIs, SQL).",
  "Write results-driven bullets: Action Verb + Tech Stack + Measurable Impact (e.g., 'Cut load time by 40%').",
  "Export as a text-selectable PDF with standard headings: Skills, Experience, Projects, Education.",
  "Test your file on our AI ATS Checker before every Big 4 or Fortune 500 application.",
];

export default function InterviewPrep() {
  const [activeCompany, setActiveCompany] = useState("big4");
  const current = COMPANY_PREP.find((c) => c.id === activeCompany) || COMPANY_PREP[0];

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-8 animate-fade-in-up">
        {/* Header */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold text-indigo-700 border border-indigo-200">
                📚 AI Job Portal Prep Hub
              </span>
              <h1 className="mt-3 text-3xl font-extrabold text-slate-900">
                Interview Prep, Roadmaps &amp; Resume Guide
              </h1>
              <p className="mt-1.5 text-sm text-slate-600">
                Company-wise interview questions, step-by-step tech roadmaps, and ATS resume checklists.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/ats-checker"
                className="rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-blue-700 transition"
              >
                ⚡ Check Resume ATS Score
              </Link>
              <Link
                to="/jobs"
                className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
              >
                🔍 Browse Jobs
              </Link>
            </div>
          </div>
        </div>

        {/* Company-wise Interview Questions */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm space-y-6">
          <h2 className="text-xl font-extrabold text-slate-900">🏢 Company-Wise Interview Preparation</h2>

          <div className="flex flex-wrap gap-2">
            {COMPANY_PREP.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveCompany(item.id)}
                className={`rounded-xl px-4 py-2 text-xs font-bold border transition ${
                  activeCompany === item.id
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-3 text-xs font-semibold text-blue-900">
            <strong>Hiring Process:</strong> {current.rounds}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {current.questions.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2 hover:border-indigo-300 transition"
              >
                <span className="text-[11px] font-extrabold text-indigo-700">Question {idx + 1}</span>
                <h3 className="text-sm font-bold text-slate-900">{item.q}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong>💡 Tip:</strong> {item.tip}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Role Roadmaps */}
        <div className="space-y-4">
          <h2 className="text-xl font-extrabold text-slate-900">🗺️ Role-Based Career Roadmaps</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {ROADMAPS.map((roadmap, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4 hover:shadow-md transition"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-slate-900">{roadmap.title}</h3>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                    {roadmap.badge}
                  </span>
                </div>
                <ol className="space-y-2 text-xs text-slate-700">
                  {roadmap.steps.map((step, sIdx) => (
                    <li key={sIdx} className="flex items-center gap-2">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-extrabold text-indigo-700">
                        {sIdx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>

        {/* ATS Resume Checklist */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-xl font-extrabold text-slate-900">📄 One-Page Fresher ATS Resume Checklist</h2>
            <Link to="/ats-checker" className="text-xs font-bold text-blue-600 hover:underline">
              Test Your Resume Now →
            </Link>
          </div>
          <ul className="grid gap-3 md:grid-cols-2">
            {RESUME_CHECKLIST.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2.5 rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-700">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
