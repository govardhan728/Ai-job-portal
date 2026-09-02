import { useEffect, useState } from "react";
import { recruiterService } from "../services/api.js";

export default function ManageRecruiters() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const data = await recruiterService.jobs();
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
        <h1 className="text-2xl font-bold">Manage Recruiters</h1>
        <p className="mt-2 text-slate-600">Review recruiter-created opportunities for the demo account.</p>
        <ul className="mt-6 space-y-3">
          {jobs.map((job) => (
            <li key={job.id} className="rounded border p-4">
              <p className="font-semibold">{job.company}</p>
              <p className="text-sm text-slate-600">{job.title} • {job.location}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
