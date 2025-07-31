import React, { useEffect, useState } from "react";
import '../../styles/ResultPage.css';
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ResultPage = () => {
  const [resultData, setResultData] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const userId = localStorage.getItem("user_id");
    if (!userId) {
      setError("User ID not found. Please login again.");
      return;
    }

    axios
      .get(`http://localhost:8000/api/result/?user_id=${userId}`)
      .then((response) => {
        setResultData(response.data);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch result. Please try again.");
      });
  }, []);

  const handleBack = () => {
    navigate("/subjects");
  };

  if (error) {
    return (
      <div className="result-page">
        <div className="result-container">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={handleBack}>Go Back</button>
        </div>
      </div>
    );
  }

  if (!resultData) {
    return (
      <div className="result-page">
        <div className="result-container">Loading result...</div>
      </div>
    );
  }

  const {
    username,
    total_questions,
    correct_answers,
    wrong_answers,
    percentage,
    passed,
  } = resultData;

  return (
    <div className="result-page">
      <div className="result-container">
        <h1 className="result-heading">Test Result Summary</h1>

        <div className="circular-progress">
          <svg width="150" height="150">
            <circle
              cx="75"
              cy="75"
              r="60"
              stroke="#ddd"
              strokeWidth="15"
              fill="none"
            />
            <circle
              cx="75"
              cy="75"
              r="60"
              stroke={passed ? "#4CAF50" : "#f44336"}
              strokeWidth="15"
              fill="none"
              strokeDasharray={`${(percentage / 100) * 377} 377`}
              transform="rotate(-90 75 75)"
              strokeLinecap="round"
            />
            <text
              x="50%"
              y="50%"
              textAnchor="middle"
              dy=".3em"
              fontSize="22"
              fontWeight="bold"
            >
              {percentage}%
            </text>
          </svg>
        </div>

        <div className="stat-boxes">
          <div className="stat-box green">
            <h3>Total Questions</h3>
            <p>{total_questions}</p>
          </div>
          <div className="stat-box blue">
            <h3>Correct</h3>
            <p>{correct_answers}</p>
          </div>
          <div className="stat-box red">
            <h3>Wrong</h3>
            <p>{wrong_answers}</p>
          </div>
          <div className="stat-box purple">
            <h3>Overall Percentage</h3>
            <div>{percentage}%</div>
          </div>
        </div>

        <div className="pass-fail-message">
          {passed ? (
            <h2 className="pass">🎉 Congratulations {username}, You Passed!</h2>
          ) : (
            <h2 className="fail">❌ Sorry {username}, You Failed.</h2>
          )}
        </div>

        <button onClick={handleBack} className="back-btn">
          Back to Subjects
        </button>
      </div>
    </div>
  );
};

export default ResultPage;