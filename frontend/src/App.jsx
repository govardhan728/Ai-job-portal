import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Public Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Jobs & Career Tools
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import JobTracker from "./pages/JobTracker";
import InterviewPrep from "./pages/InterviewPrep";

// Student
import StudentDashboard from "./pages/StudentDashboard";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import UploadResume from "./pages/UploadResume";
import SavedJobs from "./pages/SavedJobs";
import AppliedJobs from "./pages/AppliedJobs";

// Recruiter
import RecruiterDashboard from "./pages/RecruiterDashboard";
import CompanyProfile from "./pages/CompanyProfile";
import PostJob from "./pages/PostJob";
import ManageJobs from "./pages/ManageJobs";
import ViewApplicants from "./pages/ViewApplicants";

// Admin
import AdminDashboard from "./pages/AdminDashboard";
import ManageStudents from "./pages/ManageStudents";
import ManageRecruiters from "./pages/ManageRecruiters";
import AdminManageJobs from "./pages/AdminManageJobs";
import DashboardStatistics from "./pages/DashboardStatistics";

// 404 & Protection
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

// Global AI Chatbot
import AiAssistantChatbot from "./components/AiAssistantChatbot";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Jobs & Public Career Tools */}
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/job/:id" element={<JobDetails />} />
        <Route path="/ats-checker" element={<UploadResume />} />
        <Route path="/job-tracker" element={<JobTracker />} />
        <Route path="/interview-prep" element={<InterviewPrep />} />

        {/* Student Routes */}
        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute role="STUDENT">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute role="STUDENT">
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-profile"
          element={
            <ProtectedRoute role="STUDENT">
              <EditProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/upload-resume"
          element={
            <ProtectedRoute role="STUDENT">
              <UploadResume />
            </ProtectedRoute>
          }
        />
        <Route
          path="/saved-jobs"
          element={
            <ProtectedRoute role="STUDENT">
              <SavedJobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/applied-jobs"
          element={
            <ProtectedRoute role="STUDENT">
              <AppliedJobs />
            </ProtectedRoute>
          }
        />

        {/* Recruiter Routes */}
        <Route
          path="/recruiter-dashboard"
          element={
            <ProtectedRoute role="RECRUITER">
              <RecruiterDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/company-profile"
          element={
            <ProtectedRoute role="RECRUITER">
              <CompanyProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/post-job"
          element={
            <ProtectedRoute role="RECRUITER">
              <PostJob />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-jobs"
          element={
            <ProtectedRoute role="RECRUITER">
              <ManageJobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/view-applicants"
          element={
            <ProtectedRoute role="RECRUITER">
              <ViewApplicants />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/manage-students" element={<ManageStudents />} />
        <Route path="/manage-recruiters" element={<ManageRecruiters />} />
        <Route path="/admin-manage-jobs" element={<AdminManageJobs />} />
        <Route path="/dashboard-statistics" element={<DashboardStatistics />} />

        {/* 404 Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <AiAssistantChatbot />
      <Footer />
    </>
  );
}

export default App;