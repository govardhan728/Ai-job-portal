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
} from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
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

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    window.dispatchEvent(new Event("storage"));
    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition duration-300 ${
      isActive
        ? "bg-white text-blue-700 font-bold shadow-sm"
        : "hover:bg-blue-600 hover:text-white"
    }`;

  return (
    <nav className="bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3.5">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white text-xl backdrop-blur-md">
            <FaBriefcase />
          </div>
          <span className="text-xl font-black tracking-tight">AI Job Portal</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-3">
          <li>
            <NavLink to="/" className={navLinkClass}>
              <FaHome />
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/jobs" className={navLinkClass}>
              <FaSearch />
              Browse Jobs
            </NavLink>
          </li>

          {user && user.role === "STUDENT" && (
            <li>
              <NavLink to="/student-dashboard" className={navLinkClass}>
                <FaUserGraduate />
                Student Dashboard
              </NavLink>
            </li>
          )}

          {user && user.role === "RECRUITER" && (
            <li>
              <NavLink to="/recruiter-dashboard" className={navLinkClass}>
                <FaBuilding />
                Recruiter Dashboard
              </NavLink>
            </li>
          )}

          {!user ? (
            <>
              <li>
                <NavLink to="/login" className={navLinkClass}>
                  <FaSignInAlt />
                  Login
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/register"
                  className="flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-bold text-white shadow hover:bg-emerald-600 transition"
                >
                  <FaUserPlus />
                  Register
                </NavLink>
              </li>
            </>
          ) : (
            <li className="flex items-center gap-3 ml-2 border-l border-white/20 pl-4">
              <span className="text-xs font-semibold text-blue-200">
                {user.email} ({user.role})
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 rounded-lg bg-rose-600/90 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700 transition"
              >
                <FaSignOutAlt />
                Logout
              </button>
            </li>
          )}
        </ul>

        {/* Mobile Toggle Button */}
        <button
          className="lg:hidden text-2xl text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-slate-900 px-6 py-4 border-t border-slate-800 space-y-3">
          <NavLink to="/" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            <FaHome /> Home
          </NavLink>
          <NavLink to="/jobs" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            <FaSearch /> Browse Jobs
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