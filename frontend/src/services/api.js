const API_BASE_URL = "http://localhost:8080";

// Enriched fallback seed jobs across Fortune 500, Big 4, Product, Service, and Startups
export const FALLBACK_JOBS = [
  {
    id: 1,
    title: "Frontend Developer (React.js)",
    company: "Google Cloud Labs",
    category: "Fortune 500",
    branch: "Frontend/UI",
    location: "Remote / San Francisco",
    salary: "$120,000 - $140,000",
    experience: "1-3 Years",
    jobType: "Full-Time",
    postedAgo: "2 hours ago",
    description: "Looking for an energetic Frontend Engineer proficient in React, Tailwind CSS, JavaScript, TypeScript, HTML5, CSS3, and Modern UI design.",
  },
  {
    id: 2,
    title: "Java Backend Engineer (Spring Boot)",
    company: "Microsoft Security",
    category: "Fortune 500",
    branch: "Java/Backend",
    location: "Seattle, WA",
    salary: "$130,000 - $155,000",
    experience: "2-4 Years",
    jobType: "Full-Time",
    postedAgo: "4 hours ago",
    description: "Build robust REST APIs, Microservices, Java, Spring Boot, Spring Security JWT, Docker, and MySQL/SQL database architectures.",
  },
  {
    id: 3,
    title: "Full Stack AI Developer",
    company: "OpenAI Research Partner",
    category: "Product",
    branch: "AI/Data",
    location: "Hybrid / New York",
    salary: "$145,000 - $170,000",
    experience: "0-2 Years",
    jobType: "Full-Time",
    postedAgo: "Today",
    description: "Develop end-to-end web applications with React, JavaScript, Node.js, Spring Boot, Python, REST APIs, and LLM AI integrations.",
  },
  {
    id: 4,
    title: "UI/UX & Frontend Specialist",
    company: "Adobe Creative Suite",
    category: "Product",
    branch: "Frontend/UI",
    location: "Remote",
    salary: "$95,000 - $115,000",
    experience: "0-1 Years",
    jobType: "Contract",
    postedAgo: "Today",
    description: "Design and implement modern responsive user interfaces using React, HTML5, CSS3, Tailwind CSS, JavaScript, and Figma.",
  },
  {
    id: 5,
    title: "Data Analyst & AI Engineer",
    company: "Amazon AWS",
    category: "Fortune 500",
    branch: "AI/Data",
    location: "Austin, TX",
    salary: "$110,000 - $135,000",
    experience: "1-2 Years",
    jobType: "Full-Time",
    postedAgo: "Yesterday",
    description: "Analyze datasets with Python, SQL, Machine Learning, Pandas, AWS, and build intelligent search algorithms.",
  },
  {
    id: 6,
    title: "Technology Consultant & Software Engineer",
    company: "EY (Ernst & Young)",
    category: "Big 4",
    branch: "CSE/IT",
    location: "Bangalore / Hybrid",
    salary: "$115,000 - $140,000",
    experience: "0-2 Years",
    jobType: "Full-Time",
    postedAgo: "1 hour ago",
    description: "Join EY Technology Consulting. Build high-scale digital platforms with Java, React, SQL, Cloud AWS, Git, and enterprise AI web applications.",
  },
  {
    id: 7,
    title: "Associate Software Analyst (Off-Campus)",
    company: "Deloitte USI",
    category: "Big 4",
    branch: "All Branches",
    location: "Hyderabad / Remote",
    salary: "₹8.5 - ₹11 LPA",
    experience: "Fresher (0-1 Yr)",
    jobType: "Full-Time",
    postedAgo: "3 hours ago",
    description: "Work with global consulting teams on Java, SQL, Cloud engineering, enterprise analytics, and full-stack web delivery.",
  },
  {
    id: 8,
    title: "Specialist Programmer (Java & React)",
    company: "Infosys Digital",
    category: "Service",
    branch: "CSE/IT",
    location: "Pune / Bangalore",
    salary: "₹9.5 - ₹12 LPA",
    experience: "Fresher (2025/2026)",
    jobType: "Full-Time",
    postedAgo: "5 hours ago",
    description: "Build cloud-native microservices using Java, Spring Boot, React, REST APIs, and SQL for Fortune 500 clients.",
  },
  {
    id: 9,
    title: "Software Engineering Intern (AI & Web)",
    company: "Razorpay Fintech",
    category: "Startup",
    branch: "CSE/IT",
    location: "Bangalore / Hybrid",
    salary: "₹45,000 / month",
    experience: "Internship",
    jobType: "Internship",
    postedAgo: "6 hours ago",
    description: "Hands-on internship building high-throughput payment UI and Node.js / Java microservices with TypeScript, React, SQL, and Docker.",
  },
  {
    id: 10,
    title: "Backend Developer Intern (Spring & Cloud)",
    company: "TCS Research & Innovation",
    category: "Service",
    branch: "Java/Backend",
    location: "Chennai / Hybrid",
    salary: "₹35,000 / month",
    experience: "Internship",
    jobType: "Internship",
    postedAgo: "1 day ago",
    description: "Collaborate with innovation labs on Java, Spring Boot, Python, AI automation, Git, and REST API testing.",
  }
];

const KNOWN_SKILLS = [
  "React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Node.js",
  "Next.js", "Java", "Spring Boot", "Python", "SQL", "MySQL", "MongoDB",
  "Docker", "Kubernetes", "AWS", "Git", "REST APIs", "Microservices",
  "Machine Learning", "AI", "Figma", "C++", "Pandas", "Angular"
];

function getAllAvailableJobs() {
  try {
    const recruiterJobs = JSON.parse(localStorage.getItem("recruiterJobsList") || "[]");
    if (Array.isArray(recruiterJobs) && recruiterJobs.length > 0) {
      const customOnly = recruiterJobs.filter(
        (rj) => !FALLBACK_JOBS.some((fj) => fj.id === rj.id)
      );
      return [...customOnly, ...FALLBACK_JOBS];
    }
  } catch {
    // ignore storage errors
  }
  return FALLBACK_JOBS;
}

function getRecruiterJobs() {
  try {
    const saved = localStorage.getItem("recruiterJobsList");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  const initial = FALLBACK_JOBS.slice(0, 3);
  localStorage.setItem("recruiterJobsList", JSON.stringify(initial));
  return initial;
}

function normalizeAppliedEntries(rawList = []) {
  if (!Array.isArray(rawList)) return [];
  return rawList.map((entry, idx) => {
    if (entry && entry.job) {
      return entry;
    }
    return {
      id: entry?.applicationId || entry?.id || Date.now() + idx,
      job: entry,
      appliedDate: entry?.appliedDate || new Date().toLocaleDateString(),
      status: entry?.status || "APPLIED",
    };
  });
}

function extractSkillsFromText(text = "") {
  const lower = text.toLowerCase();
  const found = KNOWN_SKILLS.filter((skill) => {
    const s = skill.toLowerCase();
    if (s === "ai") return /\bai\b|artificial intelligence|llm/i.test(text);
    if (s === "git") return /\bgit\b|github/i.test(text);
    if (s === "java") return /\bjava\b/i.test(text);
    if (s === "sql") return /\bsql\b|mysql|postgres/i.test(text);
    if (s === "c++") return /c\+\+/i.test(text);
    return lower.includes(s);
  });
  return found.length > 0 ? found : ["Java", "React", "JavaScript", "SQL", "Git"];
}

function scoreJobsForSkills(skillsList = []) {
  const normalized = skillsList.map((s) => s.toLowerCase());
  const allJobs = getAllAvailableJobs();

  return allJobs
    .map((job) => {
      const jobText = `${job.title} ${job.description}`.toLowerCase();
      const jobSkills = KNOWN_SKILLS.filter((k) => jobText.includes(k.toLowerCase()));
      const matched = jobSkills.filter((js) =>
        normalized.some((us) => us.includes(js.toLowerCase()) || js.toLowerCase().includes(us))
      );
      const missing = jobSkills.filter((js) => !matched.includes(js));
      const baseRatio = jobSkills.length > 0 ? matched.length / jobSkills.length : 0.5;
      const matchPercentage = Math.min(98, Math.max(58, Math.round(52 + baseRatio * 44)));

      const fitReason =
        matched.length > 0
          ? `Strong alignment with ${matched.slice(0, 4).join(", ")} found in your resume.`
          : `Good foundational fit for ${job.title} — build ${missing.slice(0, 2).join(", ")} to boost readiness.`;

      return {
        job,
        matchPercentage,
        matchedSkills: matched,
        missingSkills: missing,
        fitReason,
      };
    })
    .sort((a, b) => b.matchPercentage - a.matchPercentage);
}

// Helper to handle client-side fallback responses when backend is offline/deployed
function handleFallbackRequest(endpoint, options) {
  const method = (options.method || "GET").toUpperCase();
  const body = options.body ? JSON.parse(options.body) : {};

  // Auth endpoints
  if (endpoint === "/api/auth/login") {
    const email = (body.email || "student@aijobportal.com").trim();
    const savedUsers = (() => {
      try {
        return JSON.parse(localStorage.getItem("registeredUsersMap") || "{}");
      } catch {
        return {};
      }
    })();
    const rememberedUser = savedUsers[email.toLowerCase()];
    const role =
      body.role?.toUpperCase() ||
      rememberedUser?.role ||
      (email.toLowerCase().includes("recruiter") ? "RECRUITER" : "STUDENT");
    return {
      token: "demo-jwt-token-2026",
      user: {
        id: rememberedUser?.id || 1,
        email,
        fullName: rememberedUser?.fullName || email.split("@")[0],
        role,
        skills: rememberedUser?.skills || "React, Java, SQL",
      },
    };
  }

  if (endpoint === "/api/auth/register" || endpoint === "/api/auth/google") {
    const email = (body.email || "demo@aijobportal.com").trim();
    const role = (body.role || "STUDENT").toUpperCase();
    const userObj = {
      id: Date.now(),
      email,
      fullName: body.fullName || email.split("@")[0],
      role,
      skills: "React, JavaScript",
    };
    try {
      const savedUsers = JSON.parse(localStorage.getItem("registeredUsersMap") || "{}");
      savedUsers[email.toLowerCase()] = userObj;
      localStorage.setItem("registeredUsersMap", JSON.stringify(savedUsers));
    } catch {
      // ignore
    }
    return {
      token: "demo-jwt-token-2026",
      user: userObj,
    };
  }

  // Jobs endpoints
  if (endpoint === "/api/jobs" || endpoint.startsWith("/api/jobs/search")) {
    const url = new URL(`http://dummy.com${endpoint}`);
    const keyword = url.searchParams.get("keyword") || "";
    const allJobs = getAllAvailableJobs();
    if (!keyword) return allJobs;
    const lower = keyword.toLowerCase();
    return allJobs.filter(
      (j) =>
        j.title.toLowerCase().includes(lower) ||
        j.company.toLowerCase().includes(lower) ||
        j.description.toLowerCase().includes(lower) ||
        j.location.toLowerCase().includes(lower) ||
        (j.category || "").toLowerCase().includes(lower) ||
        (j.branch || "").toLowerCase().includes(lower) ||
        (j.jobType || "").toLowerCase().includes(lower)
    );
  }

  if (endpoint.startsWith("/api/jobs/")) {
    const id = parseInt(endpoint.split("/").pop());
    const allJobs = getAllAvailableJobs();
    return allJobs.find((j) => j.id === id) || allJobs[0];
  }

  // Recruiter endpoints
  if (endpoint === "/api/recruiter/jobs" && method === "GET") {
    return getRecruiterJobs();
  }

  if (endpoint === "/api/recruiter/jobs" && method === "POST") {
    const current = getRecruiterJobs();
    const newJob = {
      id: Date.now(),
      title: body.title || "Software Engineer",
      company: body.company || "Tech Corp",
      category: body.category || "Startup",
      branch: body.branch || "CSE/IT",
      location: body.location || "Remote",
      salary: body.salary || "Competitive",
      description: body.description || "Exciting software engineering role.",
      jobType: body.jobType || "Full-Time",
      postedAgo: "Just now",
    };
    const updated = [newJob, ...current];
    localStorage.setItem("recruiterJobsList", JSON.stringify(updated));
    return newJob;
  }

  if (endpoint.startsWith("/api/recruiter/jobs/") && method === "PUT") {
    const id = parseInt(endpoint.split("/").pop());
    const updated = getRecruiterJobs().map((j) => (j.id === id ? { ...j, ...body } : j));
    localStorage.setItem("recruiterJobsList", JSON.stringify(updated));
    return updated.find((j) => j.id === id) || { success: true };
  }

  if (endpoint.startsWith("/api/recruiter/jobs/") && method === "DELETE") {
    const id = parseInt(endpoint.split("/").pop());
    const filtered = getRecruiterJobs().filter((j) => j.id !== id);
    localStorage.setItem("recruiterJobsList", JSON.stringify(filtered));
    return { success: true, message: "Job deleted successfully" };
  }

  if (endpoint.startsWith("/api/recruiter/applicants/")) {
    const jobId = parseInt(endpoint.split("/").pop());
    const job = getAllAvailableJobs().find((j) => j.id === jobId);
    const currentUser = (() => {
      try {
        return JSON.parse(localStorage.getItem("user") || "null");
      } catch {
        return null;
      }
    })();
    const appliedList = (() => {
      try {
        return normalizeAppliedEntries(JSON.parse(localStorage.getItem("appliedJobsList") || "[]"));
      } catch {
        return [];
      }
    })();
    const uploadedResume = (() => {
      try {
        return JSON.parse(localStorage.getItem("uploadedResume") || "null");
      } catch {
        return null;
      }
    })();

    const demoApplicants = [
      {
        id: 9001,
        status: "APPLIED",
        appliedDate: new Date().toLocaleDateString(),
        atsScore: 89,
        applicant: {
          fullName: "Aarav Sharma",
          email: "aarav.sharma@example.com",
          skills: "React, Java, Spring Boot, SQL",
          resumeName: "Aarav_Sharma_Resume.pdf",
        },
        job,
      },
      {
        id: 9002,
        status: "SHORTLISTED",
        appliedDate: new Date().toLocaleDateString(),
        atsScore: 93,
        applicant: {
          fullName: "Priya Reddy",
          email: "priya.reddy@example.com",
          skills: "TypeScript, React, Python, AWS, Docker",
          resumeName: "Priya_Reddy_CV.pdf",
        },
        job,
      },
    ];

    if (currentUser && appliedList.some((entry) => entry.job?.id === jobId)) {
      demoApplicants.unshift({
        id: 9000,
        status: "APPLIED",
        appliedDate: new Date().toLocaleDateString(),
        atsScore: uploadedResume?.analysis?.atsScore || 86,
        applicant: {
          fullName: currentUser.fullName || currentUser.email?.split("@")[0] || "Candidate",
          email: currentUser.email,
          skills: currentUser.skills || "React, Java, SQL",
          resumeName: uploadedResume?.fileName || currentUser.resumeName || "Resume.pdf",
        },
        job,
      });
    }

    return demoApplicants;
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
    return saved ? JSON.parse(saved) : [FALLBACK_JOBS[0], FALLBACK_JOBS[5]];
  }

  if (endpoint === "/api/student/applied-jobs") {
    const applied = localStorage.getItem("appliedJobsList");
    if (applied) {
      return normalizeAppliedEntries(JSON.parse(applied));
    }
    return normalizeAppliedEntries([FALLBACK_JOBS[0], FALLBACK_JOBS[5]]);
  }

  if (endpoint.startsWith("/api/student/save/") && method === "DELETE") {
    const jobId = parseInt(endpoint.split("/").pop());
    const saved = JSON.parse(localStorage.getItem("savedJobsList") || "[]");
    const updated = saved.filter((j) => j.id !== jobId);
    localStorage.setItem("savedJobsList", JSON.stringify(updated));
    return { success: true, message: "Job removed from saved list!" };
  }

  if (endpoint.startsWith("/api/student/save/")) {
    const jobId = parseInt(endpoint.split("/").pop());
    const job = getAllAvailableJobs().find((j) => j.id === jobId) || FALLBACK_JOBS[0];
    const saved = JSON.parse(localStorage.getItem("savedJobsList") || "[]");
    if (!saved.some((j) => j.id === job.id)) {
      saved.push(job);
      localStorage.setItem("savedJobsList", JSON.stringify(saved));
    }
    return { success: true, message: "Job saved successfully!" };
  }

  if (endpoint.startsWith("/api/student/apply/")) {
    const jobId = parseInt(endpoint.split("/").pop());
    const job = getAllAvailableJobs().find((j) => j.id === jobId) || FALLBACK_JOBS[0];
    const existing = normalizeAppliedEntries(
      JSON.parse(localStorage.getItem("appliedJobsList") || "[]")
    );
    if (!existing.some((entry) => entry.job?.id === job.id)) {
      existing.unshift({
        id: Date.now(),
        job,
        appliedDate: new Date().toLocaleDateString(),
        status: "APPLIED",
      });
      localStorage.setItem("appliedJobsList", JSON.stringify(existing));
    }
    return { success: true, message: "Application submitted successfully!" };
  }

  // AI Endpoints
  if (endpoint === "/api/ai/analyze-resume") {
    const combinedText = `${body.resumeText || ""} ${body.fileName || ""}`.trim();
    const detectedSkills = extractSkillsFromText(combinedText);
    const desiredSkills = ["React", "TypeScript", "Java", "Spring Boot", "SQL", "Docker", "AWS", "Git", "REST APIs"];
    const missingSkills = desiredSkills.filter(
      (s) => !detectedSkills.some((d) => d.toLowerCase() === s.toLowerCase())
    );

    const hasQuantifiedMetrics = /\d+%|\d+\s*(years|yrs|projects|users)/i.test(combinedText);
    const hasContactOrSections = /experience|education|project|skills|github|linkedin|@/i.test(combinedText);
    const atsScore = Math.min(
      97,
      Math.max(68, 62 + detectedSkills.length * 4 + (hasContactOrSections ? 6 : 0) + (hasQuantifiedMetrics ? 5 : 0))
    );
    const overallScore = Math.min(96, Math.max(66, atsScore - 2));
    const suitableJobs = scoreJobsForSkills(detectedSkills).slice(0, 4);

    return {
      atsScore,
      overallScore,
      detectedSkills,
      matchingSkills: detectedSkills,
      missingSkills: missingSkills.slice(0, 5),
      summary: `Your resume scored ${atsScore}/100 on ATS compatibility for ${body.targetRole || "Software Engineering"} roles with ${detectedSkills.length} key technical skills detected.`,
      suggestions: [
        missingSkills[0] ? `Add ${missingSkills[0]} and ${missingSkills[1] || "cloud deployment"} keywords to match top job descriptions.` : "Strong keyword coverage across core full-stack technologies!",
        "Include measurable impact in bullet points (e.g., 'Reduced API response time by 35%').",
        "Keep section headers standard (Skills, Experience, Projects, Education) for clean ATS parsing.",
      ],
      suitableJobs,
    };
  }

  if (endpoint === "/api/ai/job-recommendations") {
    const skillTokens = (body.skills || "Java, React, SQL")
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    return scoreJobsForSkills(skillTokens);
  }

  if (endpoint === "/api/ai/skill-gap") {
    const jobId = parseInt(body.jobId || 1);
    const job = getAllAvailableJobs().find((j) => j.id === jobId) || FALLBACK_JOBS[0];
    const userSkills = (body.skills || "Java, React, SQL")
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const jobText = `${job.title} ${job.description}`.toLowerCase();
    const required = KNOWN_SKILLS.filter((k) => jobText.includes(k.toLowerCase()));
    const matchingSkills = required.filter((r) =>
      userSkills.some((u) => u.toLowerCase() === r.toLowerCase())
    );
    const missingSkills = required.filter((r) => !matchingSkills.includes(r));
    const matchPercentage = required.length > 0 ? Math.min(96, Math.max(55, Math.round(50 + (matchingSkills.length / required.length) * 46))) : 80;

    return {
      jobId,
      matchedSkills: matchingSkills,
      matchingSkills,
      missingSkills,
      matchPercentage,
      recommendedCourses: missingSkills.slice(0, 3).map((s) => `Practical ${s} Mastery & Real-World Projects`),
      roadmapAdvice: missingSkills.length > 0
        ? `Focus next 2-3 weeks on ${missingSkills.slice(0, 2).join(" and ")} to raise your readiness for ${job.company}.`
        : `You already cover the core stack for ${job.title}! Focus on mock interviews and system design.`,
    };
  }

  if (endpoint === "/api/ai/chatbot") {
    const msg = (body.message || "").toLowerCase();
    let reply = "";

    if (msg.includes("eligab") || msg.includes("eligible") || msg.includes("company") || msg.includes("qualify")) {
      reply = "Based on your profile skills (React, Java, SQL), you are eligible for most mid-level Software Developer and Frontend Engineer positions! Companies like Google, Microsoft, EY, Deloitte, and Amazon actively hire candidates with your skill set.";
    } else if (msg.includes("suitable") || msg.includes("best job") || msg.includes("which job") || msg.includes("right job") || msg.includes("career")) {
      reply = "Based on your skills, top matches are:\n\n🥇 Frontend Developer (React.js) at Google Cloud Labs\n🥈 Technology Consultant at EY\n🥉 Full Stack AI Developer at OpenAI Research Partner\n\nTry the ATS Checker page to get an exact fit percentage for your resume!";
    } else if (msg.includes("resume") || msg.includes("cv") || msg.includes("ats")) {
      reply = "Open ATS Checker in the top menu and upload your resume from your folder to immediately get your ATS score, missing keywords, and matching jobs!";
    } else if (msg.includes("interview") || msg.includes("prepare") || msg.includes("question")) {
      reply = "Visit the Interview Prep page in the navigation bar for company-specific questions (Big 4, Fortune 500, Service IT) and role roadmaps!";
    } else if (msg.includes("salary") || msg.includes("pay") || msg.includes("compensation") || msg.includes("ctc")) {
      reply = "Typical ranges:\n• Fresher Product / Big 4: ₹8.5 – ₹14 LPA\n• Mid-Level Full Stack: $110,000 – $155,000/yr\n• Internships: ₹35,000 – ₹45,000/mo";
    } else if (msg.includes("skill") || msg.includes("learn") || msg.includes("course") || msg.includes("improve") || msg.includes("study")) {
      reply = "High-demand skills to learn next:\n1. TypeScript\n2. Spring Boot & Microservices\n3. Docker & Cloud (AWS)";
    } else if (msg.includes("apply") || msg.includes("search") || msg.includes("find job") || msg.includes("hiring") || msg.includes("openings")) {
      reply = "Go to Browse Jobs to filter by Fortune 500, Big 4, Product, Service, or Startups and apply with 1-click Gmail notifications!";
    } else if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey") || msg.includes("good")) {
      reply = "Hello! 👋 Welcome to AI Job Portal. Ask me about suitable jobs, resume ATS score, interview prep, or skills!";
    } else if (msg.includes("thank") || msg.includes("thanks") || msg.includes("helpful")) {
      reply = "You're welcome! 😊 Good luck with your applications! 🚀";
    } else {
      reply = `Try opening ATS Checker or Interview Prep from the top navigation bar, or ask me about:\n• "Which job is suitable for me?"\n• "How to prepare for EY or Google interviews?"\n• "What skills should I learn next?"`;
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
    console.warn(`Backend fetch failed for ${endpoint}, using seamless fallback mode.`, error);
    return handleFallbackRequest(endpoint, options);
  }
}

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

export const jobService = {
  getAllJobs: () => request("/api/jobs"),

  search: (keyword = "") =>
    request(`/api/jobs/search?keyword=${encodeURIComponent(keyword)}`),

  getJobById: (id) => request(`/api/jobs/${id}`),
};

export const studentService = {
  profile: () => request("/api/student/profile"),

  updateProfile: (data) =>
    request("/api/student/profile", {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  savedJobs: () => request("/api/student/saved-jobs"),

  appliedJobs: () => request("/api/student/applied-jobs"),

  applyToJob: (jobId) =>
    request(`/api/student/apply/${jobId}`, {
      method: "POST",
    }),

  saveJob: (jobId) =>
    request(`/api/student/save/${jobId}`, {
      method: "POST",
    }),

  unsaveJob: (jobId) =>
    request(`/api/student/save/${jobId}`, {
      method: "DELETE",
    }),
};

export const recruiterService = {
  jobs: () => request("/api/recruiter/jobs"),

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

  applicants: (jobId) => request(`/api/recruiter/applicants/${jobId}`),
};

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

const api = {
  authService,
  jobService,
  studentService,
  recruiterService,
  aiService,
};

export default api;
