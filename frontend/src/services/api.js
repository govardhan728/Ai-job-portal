const API_BASE_URL = "http://localhost:8080";

async function request(endpoint, options = {}) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  const text = await response.text();

  let data = {};

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { message: text };
  }

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.dispatchEvent(new Event("storage"));
    }
    throw new Error(
      data.message || `Request failed with status ${response.status}`
    );
  }

  return data;
}


/* =========================
   AUTH SERVICE
========================= */

export const authService = {
  login: (data) =>
    request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  register: (data) =>
    request("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  googleAuth: (data) =>
    request("/api/auth/google", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};


/* =========================
   JOB SERVICE
========================= */

export const jobService = {
  getAllJobs: () =>
    request("/api/jobs"),

  search: (keyword = "") =>
    request(
      `/api/jobs/search?keyword=${encodeURIComponent(keyword)}`
    ),

  getJobById: (id) =>
    request(`/api/jobs/${id}`),
};


/* =========================
   STUDENT SERVICE
========================= */

export const studentService = {

  profile: () =>
    request("/api/student/profile"),

  updateProfile: (data) =>
    request("/api/student/profile", {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  savedJobs: () =>
    request("/api/student/saved-jobs"),

  appliedJobs: () =>
    request("/api/student/applied-jobs"),

  /* Apply to a job */
  applyToJob: (jobId) =>
    request(`/api/student/apply/${jobId}`, {
      method: "POST",
    }),

  /* Save a job */
  saveJob: (jobId) =>
    request(`/api/student/save/${jobId}`, {
      method: "POST",
    }),
};


/* =========================
   RECRUITER SERVICE
========================= */

export const recruiterService = {

  jobs: () =>
    request("/api/recruiter/jobs"),

  createJob: (data) =>
    request("/api/recruiter/jobs", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  updateJob: (id, data) =>
    request(`/api/recruiter/jobs/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  deleteJob: (id) =>
    request(`/api/recruiter/jobs/${id}`, {
      method: "DELETE",
    }),
};


/* =========================
   AI SERVICE
========================= */

export const aiService = {
  analyzeResume: (data) =>
    request("/api/ai/analyze-resume", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getJobRecommendations: (skills = "Java, React, SQL") =>
    request("/api/ai/job-recommendations", {
      method: "POST",
      body: JSON.stringify({ skills }),
    }),

  analyzeSkillGap: (jobId, skills = "Java, SQL") =>
    request("/api/ai/skill-gap", {
      method: "POST",
      body: JSON.stringify({ jobId, skills }),
    }),

  askChatbot: (message, currentSkills = "Java, React") =>
    request("/api/ai/chatbot", {
      method: "POST",
      body: JSON.stringify({ message, userRole: "STUDENT", currentSkills }),
    }),
};


/* =========================
   DEFAULT API
========================= */

const api = {
  authService,
  jobService,
  studentService,
  recruiterService,
  aiService,
};

export default api;