# 🚀 AI Job Portal – Intelligent Career & Hiring Platform

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-success?style=for-the-badge&logo=vercel)](https://ai-job-portal-sigma-three.vercel.app)
[![React](https://img.shields.io/badge/Frontend-React%2019%20+%20Vite-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS%20v4-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Spring Boot](https://img.shields.io/badge/Backend-Spring%20Boot%203-6db33f?style=for-the-badge&logo=springboot)](https://spring.io/projects/spring-boot)
[![MySQL](https://img.shields.io/badge/Database-MySQL-4479a1?style=for-the-badge&logo=mysql)](https://www.mysql.com/)

A modern, full-stack **AI-powered Job Portal and Recruitment Management System**. Built with a **React 19 Vite** frontend, a robust **Spring Boot** REST backend, and intelligent career assistance features including AI resume analysis, skill-gap roadmaps, smart career chatbots, and automated application confirmation emails.

---

## 🌐 Live Application
- **Production URL:** [https://ai-job-portal-sigma-three.vercel.app](https://ai-job-portal-sigma-three.vercel.app)
- **Deployment Platform:** Vercel

---

## ✨ Key Features

### 👨‍🎓 For Students / Job Seekers
- **Intelligent Job Search & Filtering:** Browse tech positions by role, keywords, tech stack (Java, React, Python), and location.
- **Featured Corporate Openings:** Direct applications to top tech and consulting firms (EY, Google, Microsoft, Amazon, Adobe).
- **📊 AI Skill-Gap Analysis:** Instant AI breakdown comparing candidate skills with job descriptions, showing match percentage and recommended learning roadmaps.
- **🤖 Smart AI Career Chatbot:** Real-time conversational AI assisting with interview preparation, resume optimization, and career guidance.
- **📩 Real-time Email Notifications:** Automated application confirmation emails delivered to Gmail via EmailJS with phone push alerts.
- **Applied & Saved Jobs Dashboard:** Manage application tracking and bookmarked positions in one place.

### 🏢 For Recruiters & Employers
- **Job Posting & Management:** Create, update, and manage job listings with required skill profiles and salary expectations.
- **Applicant Review:** Track applicant submissions and candidate qualifications.

### ⚡ Smart Resilient Architecture
- **Offline / Cloud Fallback Mode:** The frontend gracefully falls back to interactive client seed data and mock responses when deployed without a live cloud database, ensuring zero downtime for portfolio viewers.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | React 19, Vite, React Router v7 |
| **Styling & UI** | Tailwind CSS v4, React Icons |
| **Backend Framework** | Spring Boot 3.x (Java 17/21) |
| **Security & Auth** | Spring Security, JWT (JSON Web Tokens), BCrypt |
| **Persistence / ORM** | Spring Data JPA, Hibernate, MySQL |
| **Email Service** | EmailJS REST API (Direct candidate inbox delivery) |
| **Hosting & CI/CD** | Vercel (Frontend SPA), Git Continuous Deployment |

---

## 📁 Project Structure

```text
AI-Job-Portal/
├── frontend/                     # React 19 Vite Application
│   ├── public/                   # Static assets & _redirects (SPA routing)
│   ├── src/
│   │   ├── components/           # Navbar, JobCard, AiJobRecommendations, Chatbot
│   │   ├── pages/                # Home, Jobs, Login, Register, Dashboards
│   │   ├── services/             # api.js (REST client & fallback), emailService.js
│   │   └── App.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── vercel.json
├── backend/                      # Spring Boot REST API
│   ├── src/main/java/com/aijobportal/backend/
│   │   ├── controller/           # Auth, Job, Application, AI Controllers
│   │   ├── entity/               # User, Job, Application Entities
│   │   ├── repository/           # Spring Data JPA Repositories
│   │   ├── security/             # JWT Filter & UserDetails
│   │   └── service/              # Business logic & AI algorithms
│   ├── src/main/resources/       # application.properties
│   └── pom.xml                   # Maven dependencies
├── vercel.json                   # Monorepo build and SPA rewrite configuration
├── netlify.toml                  # Netlify deployment configuration
└── README.md
```

---

## 🚀 Getting Started Locally

### Prerequisites
- **Node.js** (v18 or higher) & **npm**
- **Java Development Kit (JDK 17 or 21)**
- **Maven**
- **MySQL Database Server**

---

### 1. Frontend Setup
```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Start local Vite development server
npm run dev -- --open
```
The frontend will start at `http://localhost:5173`.

---

### 2. Backend Setup
1. Create a MySQL database:
```sql
CREATE DATABASE ai_job_portal;
```

2. Configure database credentials in `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ai_job_portal?useSSL=false&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=your_password
```

3. Run the Spring Boot application:
```bash
# Navigate to backend directory
cd backend

# Run with Maven wrapper
./mvnw spring-boot:run
```
The backend API server will run at `http://localhost:8080`.

---

## 📩 Setting Up Email Notifications (EmailJS)

To receive real confirmation emails on your phone when applying to jobs:
1. Sign up for a free account at [EmailJS](https://www.emailjs.com/).
2. Create an **Email Service** (connect your Gmail) $\rightarrow$ Copy the **Service ID**.
3. Create an **Email Template** with `{{to_email}}` and `{{job_title}}` $\rightarrow$ Copy the **Template ID**.
4. Copy your **Public Key** from **Account > API Keys**.
5. On the website, click **"📧 Email Alerts: Configure Keys"** and save your keys.

---

## 👨‍💻 Author
- **Govardhan Raju**
- GitHub: [@govardhan728](https://github.com/govardhan728)

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
