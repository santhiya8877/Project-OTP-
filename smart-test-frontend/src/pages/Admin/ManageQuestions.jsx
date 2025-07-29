import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { FaPlus, FaEdit, FaTrash, FaSearch } from "react-icons/fa";
import "../../styles/ManageQuestions.css";

const ManageQuestions = () => {
  const [questions, setQuestions] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const fetchQuestions = () => {
    const params = {};
    if (searchTerm) params.search = searchTerm;
    if (selectedSubject) params.subject = selectedSubject;

    api
      .get("admin/questions/", { params })
      .then((res) => setQuestions(res.data))
      .catch((err) => console.error("Error fetching questions:", err));
  };

  useEffect(() => {
    // Load all questions and subjects on initial render
    fetchQuestions();
    api
      .get("admin/subjects/")
      .then((res) => setSubjects(res.data))
      .catch((err) => console.error("Error fetching subjects:", err));
  }, []);

  useEffect(() => {
    fetchQuestions();
  }, [searchTerm, selectedSubject]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this question?")) {
      api.delete(`admin/questions/${id}/`).then(fetchQuestions);
    }
  };

  return (
    <div className="mq-container">
      <div className="mq-header">
        <h2>Manage Questions</h2>
        <div className="mq-controls">
          <div className="mq-search">
            <FaSearch className="mq-search-icon" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="mq-subject-select"
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
          >
            <option value="">All Subjects</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          <button
            className="mq-add-btn"
            onClick={() => (window.location.href = "/admin/add-question")}
          >
            <FaPlus /> Add Question
          </button>
        </div>
      </div>

      <div className="mq-list">
        {questions.length === 0 ? (
          <p className="no-results">No questions found.</p>
        ) : (
          questions.map((q) => (
            <div key={q.id} className="mq-card">
              <div className="mq-left">
                <div className="mq-subject">{q.subject?.name || "Unknown Subject"}</div>
                <div className="mq-text">{q.question_text}</div>
                <div className="mq-stats">
                  <span>Difficulty: {q.difficulty}</span>
                  <span>✔ {q.correct_count} | ✘ {q.wrong_count}</span>
                </div>
              </div>

              <div className="mq-actions">
                <FaEdit
                  title="Edit"
                  className="mq-icon edit"
                  onClick={() =>
                    (window.location.href = `/admin/edit-question/${q.id}`)
                  }
                />
                <FaTrash
                  title="Delete"
                  className="mq-icon delete"
                  onClick={() => handleDelete(q.id)}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ManageQuestions;
