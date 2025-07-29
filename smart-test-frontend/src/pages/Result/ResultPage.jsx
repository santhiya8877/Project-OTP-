import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../../styles/ResultPage.css';
import { FaUserCircle } from "react-icons/fa";
 // ✅ External CSS
 const username = localStorage.getItem("username") || "User";


const ResultPage = () => {
  const [result, setResult] = useState(null);
 const userId = localStorage.getItem("user_id");
// Replace with real user ID from auth

  useEffect(() => {
  axios.get(`http://localhost:8000/api/result/?user_id=${userId}`)
    .then(res => {
      console.log("Result Data:", res.data);
      setResult(res.data);
    })
    .catch(err => {
      console.error("Failed to load result:", err);
    });
}, []);



  if (!result) return <div className="result-loading">Loading result...</div>;

  const { total_questions, correct_answers, wrong_answers, percentage, passed } = result;

  return (

    <div className="result-wrapper">
      <div className="result-container">
        <div className="result-user">
  <FaUserCircle className="user-icon" />
  <span className="user-name">{result.username}</span>
</div>

        <h2 className={`result-title ${passed ? 'passed' : 'failed'}`}>
          {passed ? 'Excellent Performance!' : 'Test Result - Failed'}
        </h2>
        <p className="result-subtitle">
          {passed ? "Good job! You've passed your test." : "Don't worry, keep practicing and try again!"}
        </p>

        <div className="result-progress">
          <svg className="progress-ring">
            <circle cx="80" cy="80" r="70" stroke="#E5E7EB" strokeWidth="15" fill="none" />
            <circle
              cx="80" cy="80" r="70"
              stroke={passed ? "#10B981" : "#EF4444"}
              strokeWidth="15"
              fill="none"
              strokeDasharray="439.82"
              strokeDashoffset={439.82 - (439.82 * percentage) / 100}
              strokeLinecap="round"
            />
          </svg>
          <div className="progress-center">
            <p className="progress-percent" style={{ color: passed ? '#10B981' : '#EF4444' }}>
              {percentage}%
            </p>
            <p className="progress-label">Success Rate</p>
          </div>
        </div>

        <div className="result-stats">
          <div className="stat-box green">
            <p className="stat-value">{total_questions}</p>
            <p className="stat-label">Total Questions</p>
          </div>
          <div className="stat-box blue">
            <p className="stat-value">{correct_answers}</p>
            <p className="stat-label">Correct Answers</p>
          </div>
          <div className="stat-box red">
            <p className="stat-value">{wrong_answers}</p>
            <p className="stat-label">Wrong Answers</p>
          </div>
          <div className="stat-box purple">
            <p className="stat-value">{percentage}%</p>
            <p className="stat-label">Overall %</p>
          </div>
        </div>

        <div className="retake-button-container">
          <button className="retake-button" onClick={() => window.location.href = '/test'}>
            Retake Test
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
