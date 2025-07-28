import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const TestPage = () => {
  const navigate = useNavigate();
  const { subjectId } = useParams();  // ✅ Get subjectId from URL params
  const [question, setQuestion] = useState(null);
  const [selectedOptionId, setSelectedOptionId] = useState(null);
 const userId = localStorage.getItem("user_id");
 // Replace with actual user logic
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
      <div className="flex justify-center items-center min-h-screen text-gray-700 text-xl font-medium animate-pulse">
        Loading question...
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen px-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-500 p-5">
          <h1 className="text-white text-2xl font-bold">Smart Test</h1>
          <p className="text-indigo-100 text-sm mt-1">Answer the question below</p>
        </div>

        {/* Question Card */}
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">{question.question_text}</h2>
          <div className="space-y-3">
            {question.options.map((opt) => (
              <label
                key={opt.id}
                className={`flex items-center p-3 border rounded-lg transition duration-300 ease-in-out cursor-pointer ${
                  selectedOptionId === opt.id
                    ? "border-blue-600 bg-blue-50"
                    : "hover:border-indigo-400 hover:bg-gray-50"
                }`}
              >
                <input
                  type="radio"
                  name="option"
                  value={opt.id}
                  checked={selectedOptionId === opt.id}
                  onChange={() => setSelectedOptionId(opt.id)}
                  className="mr-3 accent-indigo-600"
                />
                <span className="text-gray-700">{opt.text}</span>
              </label>
            ))}
          </div>

          <button
            onClick={submitAnswer}
            className="mt-6 w-full bg-gradient-to-r from-blue-600 to-indigo-500 text-white py-2.5 rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-indigo-600 transition"
          >
            Submit Answer
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestPage;
