import { Link } from "react-router-dom";
import {
  FaBriefcase,
  FaFacebook,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-8 py-12 grid sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <FaBriefcase className="text-2xl text-blue-400" />
            <h2 className="text-xl font-black">AI Job Portal</h2>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Smart job discovery across Fortune 500, Big 4, Product &amp; Startup roles—powered by instant ATS scoring, Job Tracking &amp; Recruiter tools.
          </p>
        </div>

        {/* Career Tools */}
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-200 mb-4">Career Tools</h3>
          <ul className="space-y-2 text-xs text-slate-300">
            <li><Link to="/jobs" className="hover:text-white transition">Browse Jobs</Link></li>
            <li><Link to="/ats-checker" className="hover:text-white transition">ATS Resume Checker</Link></li>
            <li><Link to="/job-tracker" className="hover:text-white transition">Application Job Tracker</Link></li>
            <li><Link to="/interview-prep" className="hover:text-white transition">Interview Prep &amp; Roadmaps</Link></li>
          </ul>
        </div>

        {/* Portal Links */}
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-200 mb-4">Company &amp; Portals</h3>
          <ul className="space-y-2 text-xs text-slate-300">
            <li><Link to="/" className="hover:text-white transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-white transition">About AI Job Portal</Link></li>
            <li><Link to="/contact" className="hover:text-white transition">Contact &amp; Support</Link></li>
            <li><Link to="/login" className="hover:text-white transition">For Recruiters (Post a Job)</Link></li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-200 mb-4">Contact</h3>
          <p className="flex items-center gap-2 mb-2 text-xs text-slate-300">
            <FaEnvelope className="text-blue-400" />
            support@aijobportal.com
          </p>
          <p className="flex items-center gap-2 text-xs text-slate-300 mb-4">
            <FaPhone className="text-blue-400" />
            +91 9876543210
          </p>
          <div className="flex gap-4 text-xl text-slate-300">
            <FaFacebook className="hover:text-blue-400 cursor-pointer transition" />
            <FaLinkedin className="hover:text-blue-300 cursor-pointer transition" />
            <FaGithub className="hover:text-white cursor-pointer transition" />
            <FaInstagram className="hover:text-pink-400 cursor-pointer transition" />
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-400">
        © 2026 AI Job Portal. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
