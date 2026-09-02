import { useEffect, useState } from "react";
import { jobService } from "../services/api.js";

export default function DashboardStatistics() {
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
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-8 shadow">
        <h1 className="text-2xl font-bold">Dashboard Statistics</h1>
        <p className="mt-2 text-slate-600">A high-level summary of the platform content.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded border p-4">
            <p className="text-sm text-slate-500">Jobs Posted</p>
            <p className="mt-2 text-3xl font-bold">{jobs.length}</p>
          </div>
          <div className="rounded border p-4">
            <p className="text-sm text-slate-500">Active Demo Accounts</p>
            <p className="mt-2 text-3xl font-bold">2</p>
          </div>
        </div>
      </div>
    </div>
  );
}
