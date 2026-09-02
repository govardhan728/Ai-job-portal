import { useEffect, useState } from "react";
import { studentService } from "../services/api.js";

export default function EditProfile() {
  const [form, setForm] = useState({ fullName: "", phone: "", university: "", skills: "", bio: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await studentService.profile();
        setForm({
          fullName: profile.fullName || "",
          phone: profile.phone || "",
          university: profile.university || "",
          skills: profile.skills || "",
          bio: profile.bio || "",
        });
      } catch (error) {
        setMessage(error.message);
      }
    };

    loadProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await studentService.updateProfile(form);
      setMessage("Profile updated successfully.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow">
        <h1 className="text-2xl font-bold">Edit Profile</h1>
        <p className="mt-2 text-slate-600">Keep your profile current for recruiters and applications.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input className="w-full rounded border px-3 py-2" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Full Name" />
          <input className="w-full rounded border px-3 py-2" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" />
          <input className="w-full rounded border px-3 py-2" value={form.university} onChange={(e) => setForm({ ...form, university: e.target.value })} placeholder="University" />
          <input className="w-full rounded border px-3 py-2" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="Skills (comma separated)" />
          <textarea className="w-full rounded border px-3 py-2" rows="4" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Short bio" />
          <button className="rounded bg-blue-700 px-4 py-2 font-semibold text-white" type="submit">Save Changes</button>
        </form>

        {message && <p className="mt-4 text-sm text-slate-700">{message}</p>}
      </div>
    </div>
  );
}
