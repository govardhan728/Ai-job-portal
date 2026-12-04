import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  FaBriefcase,
  FaHome,
  FaSignInAlt,
  FaUserPlus,
  FaUserGraduate,
  FaBuilding,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaSearch,
  FaFileAlt,
  FaTasks,
  FaBookOpen,
  FaSun,
  FaMoon,
} from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "dark";
    } catch {
      return "dark";
    }
  });
  const navigate = useNavigate();

  const loadUser = () => {
    try {
      const storedUser = localStorage.getItem("user");
      setUser(storedUser ? JSON.parse(storedUser) : null);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    loadUser();
    window.addEventListener("storage", loadUser);
    return () => window.removeEventListener("storage", loadUser);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    window.dispatchEvent(new Event("storage"));
    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs xl:text-sm font-semibold transition duration-300 whitespace-nowrap ${
      isActive
        ? "bg-white text-blue-700 dark:bg-blue-500 dark:text-white font-bold shadow-sm"
        : "hover:bg-blue-600 hover:text-white"
    }`;

  return (
    <nav className="bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 text-white shadow-lg sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-5 py-3.5">
        {/* Brand Logo (Project Name Preserved) */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white text-xl backdrop-blur-md">
            <FaBriefcase />
          </div>
          <span className="text-xl font-black tracking-tight">AI Job Portal</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-1.5 xl:gap-2">
          <li>
            <NavLink to="/" className={navLinkClass}>
              <FaHome /> Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/jobs" className={navLinkClass}>
              <FaSearch /> Jobs
            </NavLink>
          </li>
          <li>
            <NavLink to="/ats-checker" className={navLinkClass}>
              <FaFileAlt /> ATS Checker
            </NavLink>
          </li>
          <li>
            <NavLink to="/job-tracker" className={navLinkClass}>
              <FaTasks /> Job Tracker
            </NavLink>
          </li>
          <li>
            <NavLink to="/interview-prep" className={navLinkClass}>
              <FaBookOpen /> Prep
            </NavLink>
          </li>

          {user && user.role === "STUDENT" && (
            <li>
              <NavLink to="/student-dashboard" className={navLinkClass}>
                <FaUserGraduate /> Dashboard
              </NavLink>
            </li>
          )}

          {user && user.role === "RECRUITER" && (
            <li>
              <NavLink to="/recruiter-dashboard" className={navLinkClass}>
                <FaBuilding /> Recruiter
              </NavLink>
            </li>
          )}

          {/* Theme Toggle Button */}
          <li>
            <button
              type="button"
              onClick={toggleTheme}
              title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Theme`}
              className="flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-white/20 transition whitespace-nowrap"
            >
              {theme === "dark" ? <FaSun className="text-amber-300" /> : <FaMoon className="text-blue-200" />}
              <span>{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
          </li>

          {!user ? (
            <>
              <li>
                <NavLink to="/login" className={navLinkClass}>
                  <FaSignInAlt /> Login
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/register"
                  className="flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs xl:text-sm font-bold text-white shadow hover:bg-emerald-600 transition whitespace-nowrap"
                >
                  <FaUserPlus /> Register
                </NavLink>
              </li>
            </>
          ) : (
            <li className="flex items-center gap-2 ml-1 border-l border-white/20 pl-3">
              <span className="text-[11px] font-semibold text-blue-200 max-w-[140px] truncate">
                {user.email} ({user.role})
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 rounded-lg bg-rose-600/90 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-rose-700 transition"
              >
                <FaSignOutAlt /> Logout
              </button>
            </li>
          )}
        </ul>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg border border-white/20 bg-white/10 p-2 text-sm text-white"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <FaSun className="text-amber-300" /> : <FaMoon />}
          </button>
          <button
            className="text-2xl text-white focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-slate-900 px-6 py-4 border-t border-slate-800 space-y-2">
          <NavLink to="/" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            <FaHome /> Home
          </NavLink>
          <NavLink to="/jobs" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            <FaSearch /> Browse Jobs
          </NavLink>
          <NavLink to="/ats-checker" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            <FaFileAlt /> ATS Checker
          </NavLink>
          <NavLink to="/job-tracker" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            <FaTasks /> Job Tracker
          </NavLink>
          <NavLink to="/interview-prep" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            <FaBookOpen /> Interview Prep
          </NavLink>

          {user && user.role === "STUDENT" && (
            <NavLink to="/student-dashboard" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              <FaUserGraduate /> Student Dashboard
            </NavLink>
          )}

          {user && user.role === "RECRUITER" && (
            <NavLink to="/recruiter-dashboard" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              <FaBuilding /> Recruiter Dashboard
            </NavLink>
          )}

          {!user ? (
            <div className="pt-2 flex flex-col gap-2">
              <NavLink to="/login" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                <FaSignInAlt /> Login
              </NavLink>
              <NavLink to="/register" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                <FaUserPlus /> Register
              </NavLink>
            </div>
          ) : (
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400">{user.email}</span>
              <button
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="rounded bg-rose-600 px-3 py-1 text-xs font-bold text-white"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
