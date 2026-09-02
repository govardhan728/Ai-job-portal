import { useEffect, useState } from "react";
import { recruiterService } from "../services/api.js";

export default function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [message, setMessage] = useState("");

  const loadJobs = async () => {
    try {
      const data = await recruiterService.jobs();
      setJobs(data);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleDelete = async (id) => {
    try {
      await recruiterService.deleteJob(id);
      setMessage("Job deleted successfully.");
      loadJobs();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-8 shadow">
        <h1 className="text-2xl font-bold">Manage Jobs</h1>
        <p className="mt-2 text-slate-600">Keep your posted roles current and remove outdated listings.</p>

        {message && <p className="mt-4 text-sm text-slate-700">{message}</p>}

        <ul className="mt-6 space-y-3">
          {jobs.map((job) => (
            <li key={job.id} className="flex items-center justify-between rounded border p-4">
              <div>
                <p className="font-semibold">{job.title}</p>
                <p className="text-sm text-slate-600">{job.company} • {job.location}</p>
              </div>
              <button className="rounded bg-red-600 px-3 py-2 text-sm font-semibold text-white" onClick={() => handleDelete(job.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
