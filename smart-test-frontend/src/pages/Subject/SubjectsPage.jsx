import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaClipboardList } from 'react-icons/fa';
import '../../styles/SubjectsPage.css'; // ✅ External CSS

const SubjectPage = () => {
  const [subjects, setSubjects] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
  axios.get("http://localhost:8000/api/subjects/")
    .then(res => setSubjects(res.data))
    .catch(err => console.error("Error loading subjects:", err));
}, []);

  const handleStartTest = (subjectId) => {
    navigate(`/test/${subjectId}`);
  };

  return (
    <div className="subject-page-container">
      {/* Sidebar */}
      <div className="subject-sidebar">
        <h1 className="sidebar-title">Smart Test</h1>
        <ul className="sidebar-list">
          <li>Dashboard</li>
          <li>My Tests</li>
          <li>Subjects</li>
          <li>Reports</li>
          <li>Help</li>
        </ul>
        <div className="sidebar-footer">
          © 2025 Smart Test
        </div>
      </div>

      {/* Main Content */}
      <div className="subject-main-content">
        <h2 className="subject-title">Mock Tests</h2>
        <div className="subject-grid">
          {subjects.map(subject => (
            <div
              key={subject.id}
              onClick={() => handleStartTest(subject.id)}
              className="subject-card"
            >
              <div className="subject-card-header">
                <div className="subject-icon-title">
                  <FaClipboardList className="subject-icon" />
                  <h3>{subject.name}</h3>
                </div>
              </div>
              <div className="progress-bar-background">
                <div className="progress-bar-fill"></div>
              </div>
              <button className="take-test-btn">
                Take Test
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubjectPage;
