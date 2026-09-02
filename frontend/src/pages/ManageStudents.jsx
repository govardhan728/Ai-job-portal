import { useEffect, useState } from "react";
import { studentService } from "../services/api.js";

export default function ManageStudents() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const loadStudents = async () => {
      try {
        const profile = await studentService.profile();
        setStudents([profile]);
      } catch (error) {
        console.error(error);
      }
    };

    loadStudents();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-8 shadow">
        <h1 className="text-2xl font-bold">Manage Students</h1>
        <p className="mt-2 text-slate-600">Review the current student profile seeded for the demo.</p>
        <ul className="mt-6 space-y-3">
          {students.map((student) => (
            <li key={student.email} className="rounded border p-4">
              <p className="font-semibold">{student.fullName || student.email}</p>
              <p className="text-sm text-slate-600">{student.university || "No university listed"}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
