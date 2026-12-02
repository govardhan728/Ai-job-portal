import { useRef, useState } from "react";
import { studentService } from "../services/api";

const RESUME_STORAGE_KEY = "uploadedResume";
const ACCEPTED_TYPES = [".pdf", ".doc", ".docx", ".txt"];

function formatFileSize(bytes) {
  if (!bytes && bytes !== 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getSavedResume() {
  try {
    const raw = localStorage.getItem(RESUME_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function UploadResume() {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [savedResume, setSavedResume] = useState(getSavedResume);
  const [resumeUrl, setResumeUrl] = useState("");
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const openFolderPicker = () => {
    setError("");
    fileInputRef.current?.click();
  };

  const validateAndSelectFile = (file) => {
    if (!file) return;
    setError("");
    setMessage("");

    const lowerName = file.name.toLowerCase();
    const isAllowed = ACCEPTED_TYPES.some((ext) => lowerName.endsWith(ext));
    if (!isAllowed) {
      setError("Please select a PDF, DOC, DOCX, or TXT file from your folder.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("File is larger than 5 MB. Please choose a smaller resume file.");
      return;
    }

    setSelectedFile(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    validateAndSelectFile(file);
    e.target.value = "";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    validateAndSelectFile(file);
  };

  const readFileAsDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Could not read file."));
      reader.readAsDataURL(file);
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!selectedFile && !resumeUrl.trim()) {
      setError("Please choose a resume file from your folder or enter a Resume URL.");
      return;
    }

    try {
      setLoading(true);
      setUploadProgress(25);

      let resumeRecord;
      let profileResumeValue;

      if (selectedFile) {
        let dataUrl = null;
        // Keep localStorage within browser quota by storing dataUrl for files <= 2 MB
        if (selectedFile.size <= 2 * 1024 * 1024) {
          dataUrl = await readFileAsDataUrl(selectedFile);
        }
        setUploadProgress(65);

        resumeRecord = {
          fileName: selectedFile.name,
          fileSize: selectedFile.size,
          fileType: selectedFile.type || selectedFile.name.split(".").pop()?.toUpperCase(),
          uploadedAt: new Date().toLocaleString(),
          dataUrl,
          source: "file",
        };
        profileResumeValue = `file://${selectedFile.name}`;
      } else {
        setUploadProgress(65);
        const cleanUrl = resumeUrl.trim();
        resumeRecord = {
          fileName: cleanUrl.split("/").pop() || "External Resume Link",
          url: cleanUrl,
          uploadedAt: new Date().toLocaleString(),
          source: "url",
        };
        profileResumeValue = cleanUrl;
      }

      await studentService.updateProfile({
        resumeUrl: profileResumeValue,
        resumeName: resumeRecord.fileName,
      });

      localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(resumeRecord));
      setUploadProgress(100);
      setSavedResume(resumeRecord);
      setSelectedFile(null);
      setResumeUrl("");
      setMessage(`✅ "${resumeRecord.fileName}" uploaded and saved to your profile!`);
    } catch (err) {
      setError(err.message || "Failed to upload resume.");
      setUploadProgress(0);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveSaved = async () => {
    localStorage.removeItem(RESUME_STORAGE_KEY);
    setSavedResume(null);
    setSelectedFile(null);
    setUploadProgress(0);
    setMessage("Saved resume cleared. You can upload a new one anytime.");
    try {
      await studentService.updateProfile({ resumeUrl: "", resumeName: "" });
    } catch {
      // Ignore if offline
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-2xl space-y-6 animate-fade-in-up">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-md">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl text-blue-700 animate-float-slow">
              📂
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Upload Resume
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Browse folders on your device or drag &amp; drop your PDF / Word resume.
              </p>
            </div>
          </div>

          {message && (
            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800 animate-slide-down">
              {message}
            </div>
          )}

          {error && (
            <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-800 animate-slide-down">
              ⚠️ {error}
            </div>
          )}

          {/* Active Saved Resume Card */}
          {savedResume && (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-scale-pop">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-lg">
                  📄
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-emerald-900 truncate">
                    Active Resume: {savedResume.fileName}
                  </p>
                  <p className="text-[11px] text-emerald-700">
                    {savedResume.fileSize ? `${formatFileSize(savedResume.fileSize)} • ` : ""}
                    Uploaded {savedResume.uploadedAt}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {savedResume.dataUrl && (
                  <a
                    href={savedResume.dataUrl}
                    download={savedResume.fileName}
                    className="rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition"
                  >
                    ⬇ Download
                  </a>
                )}
                {savedResume.url && (
                  <a
                    href={savedResume.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition"
                  >
                    🔗 Open
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleRemoveSaved}
                  className="rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50 transition"
                >
                  Remove
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {/* Hidden Native File Input (opens OS Folders) */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileChange}
              className="hidden"
            />

            {/* Clickable Drag & Drop Folder Zone */}
            <div
              role="button"
              tabIndex={0}
              onClick={openFolderPicker}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") openFolderPicker();
              }}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-300 ${
                isDragging
                  ? "border-blue-600 bg-blue-50 scale-[1.01] shadow-md"
                  : selectedFile
                  ? "border-indigo-400 bg-indigo-50/50"
                  : "border-slate-300 bg-slate-50/70 hover:border-blue-500 hover:bg-blue-50/40"
              }`}
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm text-3xl">
                {selectedFile ? "📑" : "📁"}
              </div>

              {selectedFile ? (
                <div className="mt-3 space-y-1 animate-scale-pop">
                  <p className="text-sm font-extrabold text-indigo-900">
                    {selectedFile.name}
                  </p>
                  <p className="text-xs font-semibold text-indigo-600">
                    {formatFileSize(selectedFile.size)} • Ready to upload
                  </p>
                  <p className="pt-1 text-[11px] text-slate-500">
                    Click here to choose a different file from your folders
                  </p>
                </div>
              ) : (
                <div className="mt-3 space-y-2">
                  <p className="text-sm font-bold text-slate-800">
                    Click to open folders &amp; select your resume
                  </p>
                  <p className="text-xs text-slate-500">
                    or drag and drop here • PDF, DOC, DOCX, TXT (Max 5 MB)
                  </p>
                  <span className="mt-2 inline-block rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-blue-700 transition">
                    📂 Browse Computer / Phone Folders
                  </span>
                </div>
              )}
            </div>

            {/* Animated Progress Bar */}
            {uploadProgress > 0 && (
              <div className="space-y-1 animate-slide-down">
                <div className="flex justify-between text-[11px] font-bold text-slate-600">
                  <span>{uploadProgress === 100 ? "Upload Complete!" : "Uploading Resume..."}</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-500"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Optional URL Fallback Toggle */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowUrlInput((prev) => !prev)}
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                {showUrlInput ? "▲ Hide Resume URL option" : "🔗 Or paste an online Resume URL instead (Drive / LinkedIn)"}
              </button>

              {showUrlInput && (
                <div className="mt-3 animate-slide-down">
                  <label className="block text-xs font-bold text-slate-700">
                    Resume URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={resumeUrl}
                    onChange={(e) => {
                      setResumeUrl(e.target.value);
                      if (e.target.value) setSelectedFile(null);
                    }}
                    placeholder="https://drive.google.com/my-resume.pdf"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || (!selectedFile && !resumeUrl.trim())}
              className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md hover:from-blue-700 hover:to-indigo-700 hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {loading ? "Uploading Resume..." : "🚀 Upload & Save Resume"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UploadResume;
