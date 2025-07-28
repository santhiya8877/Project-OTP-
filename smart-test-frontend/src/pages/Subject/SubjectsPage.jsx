import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaClipboardList } from 'react-icons/fa';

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
    <div className="flex min-h-screen bg-gradient-to-tr from-indigo-600 via-blue-600 to-purple-700 text-white">
      {/* Sidebar */}
      <div className="w-64 bg-white text-blue-700 shadow-lg p-6 space-y-6">
        <h1 className="text-2xl font-extrabold text-center">Smart Test</h1>
        <ul className="space-y-4 font-medium">
          <li className="hover:text-indigo-500 cursor-pointer">Dashboard</li>
          <li className="hover:text-indigo-500 cursor-pointer">My Tests</li>
          <li className="hover:text-indigo-500 cursor-pointer">Subjects</li>
          <li className="hover:text-indigo-500 cursor-pointer">Reports</li>
          <li className="hover:text-indigo-500 cursor-pointer">Help</li>
        </ul>
        <div className="mt-10 border-t pt-4 text-sm text-gray-500">
          © 2025 Smart Test
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">
        <h2 className="text-3xl font-bold mb-6">Mock Tests</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {subjects.map(subject => (
            <div
              key={subject.id}
              onClick={() => handleStartTest(subject.id)}
              className="cursor-pointer bg-white text-blue-800 rounded-2xl shadow-lg hover:shadow-xl p-6 hover:scale-[1.02] transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center space-x-2">
                  <FaClipboardList className="text-indigo-500 text-lg" />
                  <h3 className="text-xl font-semibold">{subject.name}</h3>
                </div>
              </div>
              <div className="h-1 w-full bg-gray-200 rounded-full mb-4">
                <div className="h-full w-0 bg-blue-500 rounded-full"></div>
              </div>
              <button className="mt-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-full text-sm hover:from-blue-600 hover:to-indigo-600 transition">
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
