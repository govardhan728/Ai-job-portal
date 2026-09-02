import { useEffect, useState } from "react";
import { recruiterService } from "../services/api.js";

export default function ViewApplicants() {
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState("");
  const [applicants, setApplicants] = useState([]);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const data = await recruiterService.jobs();
        setJobs(data);
        if (data[0]) {
          setSelectedJobId(data[0].id);
        }
      } catch (error) {
        console.error(error);
      }
    };

    loadJobs();
  }, []);

  useEffect(() => {
    if (!selectedJobId) {
      return;
    }

    const loadApplicants = async () => {
      try {
        const data = await recruiterService.applicants(selectedJobId);
        setApplicants(data);
      } catch (error) {
        console.error(error);
      }
    };

    loadApplicants();
  }, [selectedJobId]);

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-8 shadow">
        <h1 className="text-2xl font-bold">View Applicants</h1>
        <p className="mt-2 text-slate-600">Review candidates who applied to each job.</p>

        <select className="mt-6 w-full rounded border px-3 py-2" value={selectedJobId} onChange={(e) => setSelectedJobId(e.target.value)}>
          {jobs.map((job) => <option key={job.id} value={job.id}>{job.title}</option>)}
        </select>

        <ul className="mt-6 space-y-3">
          {applicants.length === 0 ? <li className="text-slate-600">No applicants yet.</li> : applicants.map((application) => <li key={application.id} className="rounded border p-4">{application.applicant?.fullName || application.applicant?.email} — {application.status}</li>)}
        </ul>
      </div>
    </div>
  );
}
