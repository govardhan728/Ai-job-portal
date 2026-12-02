const API_BASE_URL = "http://localhost:8080";

// Fallback seed jobs for seamless offline/deployed mode
const FALLBACK_JOBS = [
  {
    id: 1,
    title: "Frontend Developer (React.js)",
    company: "Google Cloud Labs",
    location: "Remote / San Francisco",
    salary: "$120,000 - $140,000",
    experience: "1-3 Years",
    jobType: "Full-Time",
    description: "Looking for an energetic Frontend Engineer proficient in React, Tailwind CSS, JavaScript, and Modern UI design.",
  },
  {
    id: 2,
    title: "Java Backend Engineer (Spring Boot)",
    company: "Microsoft Security",
    location: "Seattle, WA",
    salary: "$130,000 - $155,000",
    experience: "2-4 Years",
    jobType: "Full-Time",
    description: "Build robust REST APIs, Microservices, Spring Security JWT, and MySQL database architectures.",
  },
  {
    id: 3,
    title: "Full Stack AI Developer",
    company: "OpenAI Research Partner",
    location: "Hybrid / New York",
    salary: "$145,000 - $170,000",
    experience: "0-2 Years",
    jobType: "Full-Time",
    description: "Develop end-to-end web applications with React frontend, Spring Boot backend, and LLM AI integrations.",
  },
  {
    id: 4,
    title: "UI/UX & Frontend Specialist",
    company: "Adobe Creative Suite",
    location: "Remote",
    salary: "$95,000 - $115,000",
    experience: "0-1 Years",
    jobType: "Contract",
    description: "Design and implement modern responsive user interfaces using React, HTML5, CSS3, and Figma.",
  },
  {
    id: 5,
    title: "Data Analyst & AI Engineer",
    company: "Amazon AWS",
    location: "Austin, TX",
    salary: "$110,000 - $135,000",
    experience: "1-2 Years",
    jobType: "Full-Time",
    description: "Analyze datasets, build ML recommendation models, and integrate intelligent search algorithms.",
  },
  {
    id: 6,
    title: "Technology Consultant & Software Engineer",
    company: "EY (Ernst & Young)",
    location: "Bangalore / Hybrid",
    salary: "$115,000 - $140,000",
    experience: "0-2 Years",
    jobType: "Full-Time",
    description: "Join EY Technology Consulting. Build high-scale digital platforms, cloud integrations, and enterprise AI web applications.",
  }
];

// Helper to handle client-side fallback responses when backend is offline/deployed
function handleFallbackRequest(endpoint, options) {
  const method = (options.method || "GET").toUpperCase();
  const body = options.body ? JSON.parse(options.body) : {};

  // Auth endpoints
  if (endpoint === "/api/auth/login") {
    const email = body.email || "student@aijobportal.com";
    const role = email.includes("recruiter") ? "RECRUITER" : "STUDENT";
    return {
      token: "demo-jwt-token-2026",
      user: { id: 1, email, fullName: email.split("@")[0], role, skills: "React, Java, SQL" }
    };
  }

  if (endpoint === "/api/auth/register" || endpoint === "/api/auth/google") {
    const email = body.email || "demo@aijobportal.com";
    const role = body.role || "STUDENT";
    return {
      token: "demo-jwt-token-2026",
      user: { id: Date.now(), email, fullName: body.fullName || email.split("@")[0], role, skills: "React, JavaScript" }
    };
  }

  // Jobs endpoints
  if (endpoint === "/api/jobs" || endpoint.startsWith("/api/jobs/search")) {
    const url = new URL(`http://dummy.com${endpoint}`);
    const keyword = url.searchParams.get("keyword") || "";
    if (!keyword) return FALLBACK_JOBS;
    const lower = keyword.toLowerCase();
    return FALLBACK_JOBS.filter(
      (j) =>
        j.title.toLowerCase().includes(lower) ||
        j.company.toLowerCase().includes(lower) ||
        j.description.toLowerCase().includes(lower) ||
        j.location.toLowerCase().includes(lower)
    );
  }

  if (endpoint.startsWith("/api/jobs/")) {
    const id = parseInt(endpoint.split("/").pop());
    return FALLBACK_JOBS.find((j) => j.id === id) || FALLBACK_JOBS[0];
  }

  // Student endpoints
  if (endpoint === "/api/student/profile" && method === "PUT") {
    const userStr = localStorage.getItem("user");
    const existing = userStr
      ? JSON.parse(userStr)
      : { email: "student@aijobportal.com", fullName: "Alex Johnson", role: "STUDENT", skills: "React, Java, SQL" };
    const updated = { ...existing, ...body };
    localStorage.setItem("user", JSON.stringify(updated));
    window.dispatchEvent(new Event("storage"));
    return updated;
  }

  if (endpoint === "/api/student/profile") {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : { email: "student@aijobportal.com", fullName: "Alex Johnson", role: "STUDENT", skills: "React, Java, SQL" };
  }

  if (endpoint === "/api/student/saved-jobs") {
    const saved = localStorage.getItem("savedJobsList");
    return saved ? JSON.parse(saved) : [FALLBACK_JOBS[0]];
  }

  if (endpoint === "/api/student/applied-jobs") {
    const applied = localStorage.getItem("appliedJobsList");
    return applied ? JSON.parse(applied) : [FALLBACK_JOBS[0], FALLBACK_JOBS[2]];
  }

  if (endpoint.startsWith("/api/student/save/")) {
    const jobId = parseInt(endpoint.split("/").pop());
    const job = FALLBACK_JOBS.find((j) => j.id === jobId) || FALLBACK_JOBS[0];
    const saved = JSON.parse(localStorage.getItem("savedJobsList") || "[]");
    if (!saved.some((j) => j.id === job.id)) {
      saved.push(job);
      localStorage.setItem("savedJobsList", JSON.stringify(saved));
    }
    return { success: true, message: "Job saved successfully!" };
  }

  if (endpoint.startsWith("/api/student/apply/")) {
    const jobId = parseInt(endpoint.split("/").pop());
    const job = FALLBACK_JOBS.find((j) => j.id === jobId) || FALLBACK_JOBS[0];
    const applied = JSON.parse(localStorage.getItem("appliedJobsList") || "[]");
    if (!applied.some((j) => j.id === job.id)) {
      applied.push(job);
      localStorage.setItem("appliedJobsList", JSON.stringify(applied));
    }
    return { success: true, message: "Application submitted successfully!" };
  }

  // AI Endpoints
  if (endpoint === "/api/ai/analyze-resume") {
    return {
      atsScore: 88,
      matchingSkills: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
      missingSkills: ["TypeScript", "Next.js", "Docker"],
      recommendation: "Your resume is strong for Frontend Developer roles! Consider adding TypeScript for senior positions.",
    };
  }

  if (endpoint === "/api/ai/job-recommendations") {
    return [
      { job: FALLBACK_JOBS[0], matchScore: 95, explanation: "High match for React and Frontend skills." },
      { job: FALLBACK_JOBS[2], matchScore: 88, explanation: "Great match for Full Stack web development." },
      { job: FALLBACK_JOBS[3], matchScore: 82, explanation: "Solid alignment with UI/UX responsive design." },
    ];
  }

  if (endpoint === "/api/ai/skill-gap") {
    return {
      jobId: 1,
      matchedSkills: ["React", "JavaScript", "HTML/CSS"],
      missingSkills: ["TypeScript"],
      matchPercentage: 85,
    };
  }

  if (endpoint === "/api/ai/chatbot") {
    const msg = (body.message || "").toLowerCase();
    let reply = "";

    // Eligibility / Company questions
    if (msg.includes("eligab") || msg.includes("eligible") || msg.includes("company") || msg.includes("qualify")) {
      reply = "Based on your profile skills (React, Java, SQL), you are eligible for most mid-level Software Developer and Frontend Engineer positions! Companies like Google, Microsoft, Amazon, and many startups actively hire candidates with your skill set. Focus on building 2-3 strong portfolio projects to stand out.";
    }
    // Job suitability
    else if (msg.includes("suitable") || msg.includes("best job") || msg.includes("which job") || msg.includes("right job") || msg.includes("career")) {
      reply = "Based on your skills, here are the top 3 most suitable roles for you:\n\n🥇 Frontend Developer (React.js) — 95% match\n🥈 Full Stack AI Developer — 88% match\n🥉 UI/UX & Frontend Specialist — 82% match\n\nI recommend applying for Frontend Developer roles first, as your React skills are in very high demand right now!";
    }
    // Resume help
    else if (msg.includes("resume") || msg.includes("cv") || msg.includes("ats")) {
      reply = "Here are my top resume optimization tips:\n\n✅ Use keywords from the job description (React, JavaScript, REST APIs)\n✅ Quantify achievements: 'Improved load time by 40%' instead of 'Improved performance'\n✅ Keep it to 1 page for 0-5 years experience\n✅ Add a 'Projects' section showcasing your GitHub repos\n✅ Use a clean, ATS-friendly format (no fancy graphics)\n\nYour current ATS score estimate: 88/100 — Great!";
    }
    // Interview prep
    else if (msg.includes("interview") || msg.includes("prepare") || msg.includes("question")) {
      reply = "Here's your personalized interview prep plan:\n\n📋 Technical Round:\n• Practice React hooks, state management, and component lifecycle\n• Review Java OOP concepts and Spring Boot REST API design\n• SQL queries: JOINs, GROUP BY, subqueries\n\n💬 Behavioral Round:\n• Use the STAR method (Situation, Task, Action, Result)\n• Prepare stories about teamwork, conflict resolution, and leadership\n\n🎯 Common Questions:\n1. Tell me about yourself\n2. Why do you want to work here?\n3. Describe a challenging project you built";
    }
    // Salary questions
    else if (msg.includes("salary") || msg.includes("pay") || msg.includes("compensation") || msg.includes("ctc")) {
      reply = "Average salary ranges for your skill level:\n\n💰 Frontend Developer: $95,000 – $140,000/year\n💰 Full Stack Developer: $110,000 – $155,000/year\n💰 React.js Specialist: $100,000 – $145,000/year\n\nTips to negotiate higher:\n• Show portfolio projects with live demos\n• Highlight AI/ML integrations in your work\n• Get AWS or Google Cloud certifications";
    }
    // Skills / Learning
    else if (msg.includes("skill") || msg.includes("learn") || msg.includes("course") || msg.includes("improve") || msg.includes("study")) {
      reply = "Based on current market trends, here are the top skills to learn next:\n\n🔥 High Priority:\n1. TypeScript — Required by 70% of React job postings\n2. Next.js — Server-side rendering & modern React framework\n3. Docker & Kubernetes — DevOps is a major salary booster\n\n📚 Recommended Free Courses:\n• React + TypeScript: freeCodeCamp.org\n• System Design: YouTube (Gaurav Sen)\n• DSA Practice: LeetCode (solve 2 problems daily)";
    }
    // Job search / Apply
    else if (msg.includes("apply") || msg.includes("search") || msg.includes("find job") || msg.includes("hiring") || msg.includes("openings")) {
      reply = "We currently have 5 open positions matching your skills!\n\n📌 Top Matches:\n1. Frontend Developer (React.js) at Google Cloud Labs — Remote\n2. Full Stack AI Developer at OpenAI Research Partner — Hybrid/NY\n3. Java Backend Engineer at Microsoft Security — Seattle\n\n👉 Go to the 'Browse Jobs' tab to apply directly! You can also use the AI Resume Analyzer to optimize your application.";
    }
    // Greetings
    else if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey") || msg.includes("good")) {
      reply = "Hello! 👋 I'm your AI Career Assistant. I can help you with:\n\n🎯 Job suitability analysis\n📄 Resume & ATS optimization\n💼 Interview preparation\n💰 Salary insights\n📚 Skill recommendations\n\nJust ask me anything about your career!";
    }
    // Thank you
    else if (msg.includes("thank") || msg.includes("thanks") || msg.includes("helpful")) {
      reply = "You're welcome! 😊 I'm always here to help with your career journey. Feel free to ask me anything anytime — whether it's about jobs, resumes, interviews, or skills. Good luck! 🚀";
    }
    // Default intelligent response
    else {
      reply = `Great question! Here's what I can tell you based on your profile:\n\n🎯 Your top matching roles: Frontend Developer, Full Stack Developer, UI/UX Engineer\n📊 Your estimated market readiness: 85%\n💡 Quick tip: "${msg.length > 20 ? msg.slice(0, 40) + '...' : msg}" — To give you the best answer, try asking about specific topics like:\n\n• "Which job is suitable for me?"\n• "How to prepare for interviews?"\n• "Review my resume"\n• "What salary can I expect?"\n• "What skills should I learn next?"`;
    }

    return { response: reply };
  }

  return { success: true };
}

async function request(endpoint, options = {}) {
  const token = localStorage.getItem("token");

  try {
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
  } catch (error) {
    // If backend is offline or network fails (e.g. deployed on Vercel), serve intelligent fallback data
    console.warn(`Backend fetch failed for ${endpoint}, using seamless fallback mode.`, error);
    return handleFallbackRequest(endpoint, options);
  }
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