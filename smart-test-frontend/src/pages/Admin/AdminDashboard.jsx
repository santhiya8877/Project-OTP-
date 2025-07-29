import React, { useEffect, useState } from "react";
import {
  FaUsers,
  FaQuestionCircle,
  FaChartLine,
  FaUserShield,
  FaSignOutAlt,
  FaUser,
} from "react-icons/fa";
import ManageUsers from "./ManageUsers";
import ManageQuestions from "./ManageQuestions"; // ✅ Imported here
import "../../styles/AdminDashboard.css";

const AdminDashboard = () => {
  const [selectedSection, setSelectedSection] = useState("dashboard");

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalQuestions: 0,
    averagePassRate: 0,
    pendingUpdates: 0,
  });

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  useEffect(() => {
    // You can fetch admin dashboard stats here
  }, []);

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-profile">
          <FaUser size={40} />
          <h3>Admin Panel</h3>
          <span>Administrator</span>
        </div>

        <ul className="sidebar-links">
          <li onClick={() => setSelectedSection("manage-users")}>
            <FaUsers /> <span>Manage Users</span>
          </li>
          <li onClick={() => setSelectedSection("dashboard")}>
            <FaChartLine /> <span>Dashboard</span>
          </li>
          <li onClick={() => setSelectedSection("manage-questions")}>
  <FaQuestionCircle /> <span>Manage Questions</span>
</li>

          <li onClick={() => setSelectedSection("update-status")}>
            <FaUserShield /> <span>Update Status</span>
          </li>
          <li>
            <button className="logout-btn" onClick={handleLogout}>
              <FaSignOutAlt /> <span>Logout</span>
            </button>
          </li>
        </ul>
      </aside>

      {/* Main Body */}
      <main className="dashboard-main">
        {selectedSection === "dashboard" && (
          <>
            <h1>Admin Dashboard - Online Test Platform</h1>
            <div className="dashboard-stats">
              <div className="stat-box">
                <h2>{stats.totalUsers}</h2>
                <p>Total Users</p>
              </div>
              <div className="stat-box">
                <h2>{stats.totalQuestions}</h2>
                <p>Total Questions</p>
              </div>
              <div className="stat-box">
                <h2>{stats.averagePassRate}%</h2>
                <p>Average Pass Rate</p>
              </div>
              <div className="stat-box">
                <h2>{stats.pendingUpdates}</h2>
                <p>Pending Updates</p>
              </div>
            </div>
          </>
        )}

        {selectedSection === "manage-users" && <ManageUsers />}
        {selectedSection === "manage-questions" && <ManageQuestions />}
      </main>
    </div>
  );
};

export default AdminDashboard;
