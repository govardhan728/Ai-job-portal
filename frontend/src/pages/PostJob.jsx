import { useState } from "react";
import { recruiterService } from "../services/api.js";

export default function PostJob() {
  const [form, setForm] = useState({ title: "", company: "", location: "", salary: "", description: "" });
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await recruiterService.createJob(form);
      setMessage("Job posted successfully.");
      setForm({ title: "", company: "", location: "", salary: "", description: "" });
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow">
        <h1 className="text-2xl font-bold">Post a New Job</h1>
        <p className="mt-2 text-slate-600">Create a new opportunity for students and applicants.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input className="w-full rounded border px-3 py-2" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Job title" />
          <input className="w-full rounded border px-3 py-2" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Company" />
          <input className="w-full rounded border px-3 py-2" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Location" />
          <input className="w-full rounded border px-3 py-2" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} placeholder="Salary" />
          <textarea className="w-full rounded border px-3 py-2" rows="4" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Job description" />
          <button className="rounded bg-blue-700 px-4 py-2 font-semibold text-white" type="submit">Post Job</button>
        </form>

        {message && <p className="mt-4 text-sm text-slate-700">{message}</p>}
      </div>
    </div>
  );
}
