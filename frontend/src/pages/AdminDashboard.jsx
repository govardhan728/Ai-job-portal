import { useEffect, useState } from "react";
import { jobService } from "../services/api.js";

export default function AdminDashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const data = await jobService.list();
        setJobs(data);
      } catch (error) {
        console.error(error);
      }
    };

    loadJobs();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="rounded-xl bg-white p-6 shadow">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="mt-2 text-slate-600">Monitor platform activity and manage the job marketplace.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a className="rounded bg-blue-700 px-4 py-2 text-sm font-semibold text-white" href="/manage-students">Manage Students</a>
            <a className="rounded border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700" href="/manage-recruiters">Manage Recruiters</a>
            <a className="rounded border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700" href="/admin-manage-jobs">Manage Jobs</a>
            <a className="rounded border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700" href="/dashboard-statistics">View Statistics</a>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-slate-500">Total Jobs</p>
            <p className="mt-2 text-3xl font-bold">{jobs.length}</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-slate-500">Demo Roles</p>
            <p className="mt-2 text-3xl font-bold">2</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-slate-500">Platform Status</p>
            <p className="mt-2 text-3xl font-bold">Live</p>
          </div>
        </div>
      </div>
    </div>
  );
}
