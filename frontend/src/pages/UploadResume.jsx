import { useState } from "react";
import { studentService } from "../services/api";

function UploadResume() {
  const [resumeUrl, setResumeUrl] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!resumeUrl.trim()) {
      setError("Please enter your resume URL.");
      return;
    }

    try {
      setLoading(true);

      await studentService.updateProfile({
        resumeUrl: resumeUrl.trim(),
      });

      setMessage("Resume updated successfully!");
      setResumeUrl("");
    } catch (err) {
      setError(err.message || "Failed to update resume.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-2xl">

        <div className="rounded-xl bg-white p-8 shadow-md">

          <h1 className="text-3xl font-bold text-gray-900">
            Upload Resume
          </h1>

          <p className="mt-2 text-gray-600">
            Add a link to your resume.
          </p>

          {message && (
            <div className="mt-5 rounded-lg bg-green-100 px-4 py-3 text-green-700">
              {message}
            </div>
          )}

          {error && (
            <div className="mt-5 rounded-lg bg-red-100 px-4 py-3 text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6">

            <label className="block font-medium text-gray-700">
              Resume URL
            </label>

            <input
              type="text"
              value={resumeUrl}
              onChange={(e) => setResumeUrl(e.target.value)}
              placeholder="https://example.com/my-resume.pdf"
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
            />

            <button
              type="submit"
              disabled={loading}
              className="mt-5 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update Resume"}
            </button>

          </form>

        </div>

      </div>
    </div>
  );
}

export default UploadResume;