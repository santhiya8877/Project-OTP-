import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ResultPage = () => {
  const [result, setResult] = useState(null);
  const userId = "user123"; // Replace with real user ID from auth

  useEffect(() => {
    axios.get(`http://localhost:8000/api/result/?user_id=${userId}`)
      .then(res => setResult(res.data))
      .catch(console.error);
  }, []);

  if (!result) return <div className="text-center p-8">Loading result...</div>;

  const { total_questions, correct_answers, wrong_answers, percentage, passed } = result;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 to-blue-500 flex justify-center items-center p-4">
      <div className="bg-white shadow-2xl rounded-3xl w-full max-w-md p-8 border border-gray-200">
        <h2 className={`text-xl font-bold text-center mb-2 ${passed ? 'text-green-500' : 'text-red-500'}`}>
          {passed ? 'Excellent Performance!' : 'Test Result - Failed'}
        </h2>
        <p className="text-gray-600 text-center mb-6">
          {passed ? "Good job! You've passed your test." : "Don't worry, keep practicing and try again!"}
        </p>
        <div className="flex justify-center mb-8">
          <div className="relative w-40 h-40">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="80" cy="80" r="70" stroke="#E5E7EB" strokeWidth="15" fill="none" />
              <circle cx="80" cy="80" r="70" stroke={passed ? "#10B981" : "#EF4444"} strokeWidth="15" fill="none"
                strokeDasharray="439.82"
                strokeDashoffset={439.82 - (439.82 * percentage) / 100}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col justify-center items-center">
              <p className="text-4xl font-bold" style={{ color: passed ? '#10B981' : '#EF4444' }}>{percentage}%</p>
              <p className="text-gray-500 text-sm">Success Rate</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="bg-green-100 rounded-xl p-4 shadow">
            <p className="text-xl font-bold text-green-600">{total_questions}</p>
            <p className="text-sm text-gray-600 mt-1">Total Questions</p>
          </div>
          <div className="bg-blue-100 rounded-xl p-4 shadow">
            <p className="text-xl font-bold text-blue-600">{correct_answers}</p>
            <p className="text-sm text-gray-600 mt-1">Correct Answers</p>
          </div>
          <div className="bg-red-100 rounded-xl p-4 shadow">
            <p className="text-xl font-bold text-red-600">{wrong_answers}</p>
            <p className="text-sm text-gray-600 mt-1">Wrong Answers</p>
          </div>
          <div className="bg-purple-100 rounded-xl p-4 shadow">
            <p className="text-xl font-bold text-purple-600">{percentage}%</p>
            <p className="text-sm text-gray-600 mt-1">Overall %</p>
          </div>
        </div>
        <div className="mt-8 text-center">
          <button
            className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-6 py-2 rounded-full shadow-md hover:scale-105 transition"
            onClick={() => window.location.href = '/test'}
          >
            Retake Test
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;




