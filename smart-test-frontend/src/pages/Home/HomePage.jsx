import api from "../../services/api";
import React, { useState, useEffect } from "react";
import { FaBars, FaTimes, FaBook, FaChalkboardTeacher, FaUserGraduate, FaPen } from "react-icons/fa";


import { Link, useNavigate } from "react-router-dom";
import "../../styles/HomePage.css";
import axios from "axios";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const isLoggedIn = !!localStorage.getItem("token");

useEffect(() => {
  if (isLoggedIn) {
    axios
      .get("http://localhost:8000/api/profile/", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        if (res.data.image) {
          setProfileImage(`http://localhost:8000${res.data.image}`);
        } else {
          // ✅ Don't navigate, just leave profileImage as null
          console.log("No profile image set yet");
        }
      })
      .catch((err) => {
        console.error("Profile fetch error", err);
        // ✅ Still stay on Home, don't navigate
      });
  }
}, []);




  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <div className="header-left">
          <button className="hamburger" onClick={toggleSidebar}>
            {sidebarOpen ? <FaTimes /> : <FaBars />}
          </button>
          <img src="/logo.png" alt="Logo" className="logo-img" />
          <h1 className="site-title">Online Test Platform</h1>
        </div>

        <div className="header-right">
          {isLoggedIn ? (
            <>
              <img
  src={profileImage || "/default-profile.png"}
  alt="Profile"
  className="nav-profile"
  onClick={() => navigate("/view-profile")}
  style={{ cursor: "pointer" }}
/>

              <button className="auth-btn logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="auth-btn">Login</Link>
              <Link to="/register" className="auth-btn signup">Sign Up</Link>
            </>
          )}
        </div>
      </header>

      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <nav>
          <ul>
            <li><FaUserGraduate className="icon" /> Dashboard</li>
            <li><FaBook className="icon" /> Tests</li>
            <li><FaChalkboardTeacher className="icon" /> Courses</li>
            <li><FaUserGraduate className="icon" /> Profile</li>
            <li onClick={() => navigate("/view-profile")}><FaUserGraduate className="icon" /> View Profile</li>
  <li onClick={() => navigate("/edit-profile")}><FaPen className="icon" /> Edit Profile</li>
          </ul>
        </nav>
      </aside>

      <main className="home-main">
        <section className="hero">
          <h2>Welcome to the Future of Learning</h2>
          <p>Take online tests, improve your skills, and achieve your goals!</p>
        </section>

        <section className="features">
          <div className="feature-box">
            <FaBook className="feature-icon" />
            <h3>Variety of Questions</h3>
            <p>Practice easy, medium, and hard level questions to boost your confidence.</p>
          </div>
          <div className="feature-box">
            <FaUserGraduate className="feature-icon" />
            <h3>Track Your Progress</h3>
            <p>Monitor your improvement with real-time analytics and reports.</p>
          </div>
          <div className="feature-box">
            <FaChalkboardTeacher className="feature-icon" />
            <h3>Expert Support</h3>
            <p>Get guidance from top mentors and resolve doubts anytime.</p>
          </div>
        </section>
      </main>
    </div>
  );
}