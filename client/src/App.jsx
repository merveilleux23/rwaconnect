// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";

/* ================= PAGES ================= */
import Home from "./pages/Home.jsx";
import Opportunities from "./pages/Opportunities.jsx";
import JobApplications from "./pages/JobApplications.jsx";
import About from "./pages/About.jsx";
import Programs from "./pages/Programs.jsx";
import Community from "./pages/Community.jsx";
import Resources from "./pages/Resources.jsx";
import Contact from "./pages/Contact.jsx";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Admin from "./pages/Admin.jsx";
import Dashboard from "./pages/Dashboard.jsx";

/* ================= ICONS ================= */
import {
  FaHome,
  FaBriefcase,
  FaUsers,
  FaBook,
  FaEnvelope,
  FaUserShield,
  FaSignInAlt,
  FaUserPlus,
  FaTachometerAlt,
  FaSignOutAlt
} from "react-icons/fa";
import { BsFillSunFill, BsFillMoonFill } from "react-icons/bs";

export default function App() {
  /* ============ THEME ============ */
  const [darkMode, setDarkMode] = useState(false);

  /* ============ USER STATE ============ */
  const [user, setUser] = useState(null);

  /* Load user from localStorage */
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  /* Logout */
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const isAdmin = user?.role === "admin";

  const navClass = darkMode
    ? "bg-[#1E1E2F] text-white"
    : "bg-[#F5F5F5] text-[#1E1E2F]";

  const linkClass =
    "flex flex-col items-center text-sm hover:text-[#2EC4B6] transition";

  return (
    <Router>
      <div
        className={
          darkMode
            ? "bg-[#1E1E2F] text-white min-h-screen transition-colors"
            : "bg-[#F5F5F5] text-[#1E1E2F] min-h-screen transition-colors"
        }
      >
        {/* ================= NAVBAR ================= */}
        <nav className={`${navClass} fixed top-0 w-full z-50 shadow-md`}>
          <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
            <h1 className="text-xl font-bold text-[#2EC4B6]">
              RwaConnect - Merveilleux
            </h1>

            <div className="flex items-center space-x-6">
              <Link to="/" className={linkClass}>
                <FaHome />
                Home
              </Link>

              <Link to="/opportunities" className={linkClass}>
                <FaBriefcase />
                Opportunities
              </Link>

              <Link to="/about" className={linkClass}>
                <FaUsers />
                About
              </Link>

              <Link to="/programs" className={linkClass}>
                <FaUsers />
                Programs
              </Link>

              <Link to="/resources" className={linkClass}>
                <FaBook />
                Resources
              </Link>

              <Link to="/contact" className={linkClass}>
                <FaEnvelope />
                Contact
              </Link>

              {/* ========== AUTH LINKS ========== */}
              {!user && (
                <>
                  <Link to="/login" className={linkClass}>
                    <FaSignInAlt />
                    Login
                  </Link>

                  <Link to="/register" className={linkClass}>
                    <FaUserPlus />
                    Register
                  </Link>
                </>
              )}

              {/* ========== ADMIN LINKS ========== */}
              {isAdmin && (
                <>
                  <Link to="/dashboard" className={linkClass}>
                    <FaTachometerAlt />
                    Dashboard
                  </Link>

                  <Link to="/admin" className={linkClass}>
                    <FaUserShield />
                    Admin
                  </Link>
                </>
              )}

              {/* ========== LOGOUT ========== */}
              {user && (
                <button onClick={logout} className={linkClass}>
                  <FaSignOutAlt />
                  Logout
                </button>
              )}

              {/* ========== THEME TOGGLE ========== */}
              <button onClick={() => setDarkMode(!darkMode)} className="text-xl">
                {darkMode ? <BsFillSunFill /> : <BsFillMoonFill />}
              </button>
            </div>
          </div>
        </nav>

        {/* ================= ROUTES ================= */}
        <div className="pt-28">
          <Routes>
            <Route path="/" element={<Home darkMode={darkMode} />} />
            <Route
              path="/opportunities"
              element={<Opportunities darkMode={darkMode} />}
            />
            <Route
              path="/my-applications"
              element={user ? <JobApplications darkMode={darkMode} /> : <Navigate to="/login" />}
            />
            <Route path="/about" element={<About darkMode={darkMode} />} />
            <Route path="/programs" element={<Programs darkMode={darkMode} />} />
            <Route path="/community" element={<Community darkMode={darkMode} />} />
            <Route path="/resources" element={<Resources darkMode={darkMode} />} />
            <Route path="/contact" element={<Contact darkMode={darkMode} />} />

            {/* AUTH */}
            <Route
              path="/login"
              element={
                user ? <Navigate to="/" /> : <Login darkMode={darkMode} setUser={setUser} />
              }
            />
            <Route
              path="/register"
              element={user ? <Navigate to="/" /> : <Register darkMode={darkMode} />}
            />

            {/* ADMIN ONLY */}
            <Route
              path="/dashboard"
              element={isAdmin ? <Dashboard darkMode={darkMode} /> : <Navigate to="/" />}
            />
            <Route
              path="/admin"
              element={isAdmin ? <Admin darkMode={darkMode} /> : <Navigate to="/" />}
            />

            {/* FALLBACK */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
