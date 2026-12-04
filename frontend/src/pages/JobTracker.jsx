import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { studentService } from "../services/api.js";

const CUSTOM_TRACKER_KEY = "customJobTrackerList";
const STATUS_OPTIONS = ["WISHLIST", "APPLIED", "INTERVIEW", "OFFER", "REJECTED"];

function getStatusBadgeClass(status) {
  switch ((status || "").toUpperCase()) {
    case "OFFER":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    case "INTERVIEW":
      return "bg-indigo-100 text-indigo-800 border-indigo-200";
    case "REJECTED":
      return "bg-rose-100 text-rose-800 border-rose-200";
    case "WISHLIST":
      return "bg-amber-100 text-amber-800 border-amber-200";
    default:
      return "bg-blue-100 text-blue-800 border-blue-200";
  }
}

export default function JobTracker() {
  const [portalApps, setPortalApps] = useState([]);
  const [customApps, setCustomApps] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(CUSTOM_TRACKER_KEY) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [form, setForm] = useState({ company: "", title: "", status: "APPLIED", link: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const applied = await studentService.appliedJobs();
        setPortalApps(Array.isArray(applied) ? applied : []);
      } catch {
        setPortalApps([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const persistCustom = (next) => {
    setCustomApps(next);
    localStorage.setItem(CUSTOM_TRACKER_KEY, JSON.stringify(next));
  };

  const handleAddTrackerItem = (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.title.trim()) return;
    const next = [
      {
        id: Date.now(),
        company: form.company.trim(),
        title: form.title.trim(),
        status: form.status,
        link: form.link.trim(),
        appliedDate: new Date().toLocaleDateString(),
      },
      ...customApps,
    ];
    persistCustom(next);
    setForm({ company: "", title: "", status: "APPLIED", link: "" });
  };

  const handleCustomStatusChange = (id, status) => {
    persistCustom(customApps.map((item) => (item.id === id ? { ...item, status } : item)));
  };

  const handleDeleteCustom = (id) => {
    persistCustom(customApps.filter((item) => item.id !== id));
  };

  const totalCount = portalApps.length + customApps.length;

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-6 animate-fade-in-up">
        {/* Header */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                📌 Application &amp; Off-Campus Job Tracker
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Track all jobs applied on AI Job Portal as well as external company career portals in one place.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/jobs"
                className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow hover:bg-blue-700 transition"
              >
                🔍 Find More Jobs
              </Link>
              <Link
                to="/ats-checker"
                className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
              >
                ⚡ ATS Checker
              </Link>
            </div>
          </div>

          {/* Summary Pills */}
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-xl font-extrabold text-slate-900">{totalCount}</p>
              <p className="text-[11px] font-bold text-slate-500">Total Tracked</p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-3">
              <p className="text-xl font-extrabold text-blue-700">{portalApps.length}</p>
              <p className="text-[11px] font-bold text-blue-700">Portal Applications</p>
            </div>
            <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3">
              <p className="text-xl font-extrabold text-indigo-700">
                {customApps.filter((c) => c.status === "INTERVIEW").length}
              </p>
              <p className="text-[11px] font-bold text-indigo-700">Interviews</p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
              <p className="text-xl font-extrabold text-emerald-700">
                {customApps.filter((c) => c.status === "OFFER").length}
              </p>
              <p className="text-[11px] font-bold text-emerald-700">Offers</p>
            </div>
          </div>
        </div>

        {/* Add External / Off-Campus Application */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-base font-extrabold text-slate-900">➕ Add Off-Campus / External Job to Tracker</h2>
          <form onSubmit={handleAddTrackerItem} className="grid gap-3 md:grid-cols-5">
            <input
              type="text"
              required
              placeholder="Company (e.g. Deloitte)"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-blue-500"
            />
            <input
              type="text"
              required
              placeholder="Role (e.g. Software Analyst)"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-blue-500"
            />
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-blue-500"
            >
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            <input
              type="url"
              placeholder="Job Link (optional)"
              value={form.link}
              onChange={(e) => setForm({ ...form, link: e.target.value })}
              className="rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow hover:bg-blue-700 transition"
            >
              Add to Tracker
            </button>
          </form>
        </div>

        {/* Portal Applications */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-base font-extrabold text-slate-900">
              🚀 Applied via AI Job Portal ({portalApps.length})
            </h2>
            {loading ? (
              <p className="text-xs text-slate-500">Loading applications...</p>
            ) : portalApps.length === 0 ? (
              <p className="text-xs text-slate-500 italic">No portal applications yet. Click Apply Now on Browse Jobs!</p>
            ) : (
              <div className="space-y-3">
                {portalApps.map((app, idx) => (
                  <div
                    key={app.id || idx}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <Link
                        to={`/job/${app.job?.id || 1}`}
                        className="font-bold text-sm text-slate-900 hover:text-blue-600 truncate block"
                      >
                        {app.job?.title || app.title || "Software Role"}
                      </Link>
                      <p className="text-xs text-slate-600">
                        {app.job?.company || app.company || "Company"} • {app.appliedDate || "Recently"}
                      </p>
                    </div>
                    <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold shrink-0 ${getStatusBadgeClass(app.status)}`}>
                      {app.status || "APPLIED"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Custom Off-Campus Tracker */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-base font-extrabold text-slate-900">
              🌐 External Career Page Tracker ({customApps.length})
            </h2>
            {customApps.length === 0 ? (
              <p className="text-xs text-slate-500 italic">
                Use the form above to track off-campus applications you submitted directly on company portals.
              </p>
            ) : (
              <div className="space-y-3">
                {customApps.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-slate-900 truncate">{item.title}</p>
                      <p className="text-xs text-slate-600">
                        {item.company} • Added {item.appliedDate}
                      </p>
                      {item.link && (
                        <a href={item.link} target="_blank" rel="noreferrer" className="text-[11px] font-bold text-blue-600 hover:underline">
                          🔗 Career Link
                        </a>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={item.status}
                        onChange={(e) => handleCustomStatusChange(item.id, e.target.value)}
                        className={`rounded-full border px-2.5 py-1 text-[10px] font-extrabold outline-none ${getStatusBadgeClass(item.status)}`}
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDeleteCustom(item.id)}
                        className="rounded-lg border border-rose-200 bg-white px-2 py-1 text-[11px] font-bold text-rose-600 hover:bg-rose-50"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
