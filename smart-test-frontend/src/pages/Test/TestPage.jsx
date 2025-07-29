import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import '../../styles/TestPage.css'; // ✅ External CSS

const TestPage = () => {
  const navigate = useNavigate();
  const { subjectId } = useParams();
  const [question, setQuestion] = useState(null);
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const userId = localStorage.getItem("user_id");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (subjectId) {
      axios
        .post("http://localhost:8000/api/start-test/", {
          subject_id: subjectId,
          user_id: userId,
        })
        .then(() => fetchQuestion())
        .catch(console.error);
    }
  }, [subjectId]);

  const fetchQuestion = () => {
    setLoading(true);
    axios
      .get(`http://localhost:8000/api/get-question/?user_id=${userId}`)
      .then((res) => {
        setQuestion(res.data);
        setSelectedOptionId(null);
        setLoading(false);
      })
      .catch((err) => {
        if (err.response?.data?.finished) {
          navigate("/result");
        } else {
          console.error(err);
        }
      });
  };

  const submitAnswer = () => {
    if (!selectedOptionId) return;
    axios
      .post("http://localhost:8000/api/submit-answer/", {
        user_id: userId,
        question_id: question.id,
        selected_option_id: selectedOptionId,
      })
      .then((res) => {
        if (res.data.finished) navigate("/result");
        else fetchQuestion();
      })
      .catch(console.error);
  };

  if (loading || !question) {
    return (
      <div className="test-loading">
        Loading question...
      </div>
    );
  }

  return (
    <div className="test-wrapper">
      <div className="test-container">
        <div className="test-header">
          <h1>Smart Test</h1>
          <p>Answer the question below</p>
        </div>

        <div className="test-content">
          <h2>{question.question_text}</h2>
          <div className="test-options">
            {question.options.map((opt) => (
              <label
                key={opt.id}
                className={`test-option ${selectedOptionId === opt.id ? "selected" : ""}`}
              >
                <input
                  type="radio"
                  name="option"
                  value={opt.id}
                  checked={selectedOptionId === opt.id}
                  onChange={() => setSelectedOptionId(opt.id)}
                />
                <span>{opt.text}</span>
              </label>
            ))}
          </div>

          <button onClick={submitAnswer} className="test-submit">
            Submit Answer
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestPage;
