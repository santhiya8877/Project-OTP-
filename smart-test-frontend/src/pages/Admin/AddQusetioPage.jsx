// src/pages/Admin/AddQuestionPage.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaPlus, FaQuestionCircle } from 'react-icons/fa';

const AddQuestionPage = () => {
  const [questionText, setQuestionText] = useState("");
  const [options, setOptions] = useState([
    { text: "", is_correct: false },
    { text: "", is_correct: false },
    { text: "", is_correct: false },
    { text: "", is_correct: false },
  ]);
  const [subjects, setSubjects] = useState([]);
  const [subjectId, setSubjectId] = useState("");
  const [difficulty, setDifficulty] = useState("easy");
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);

  useEffect(() => {
    axios.get("http://localhost:8000/api/subjects/")
      .then(res => {
        setSubjects(res.data);
        if (res.data.length > 0) setSubjectId(res.data[0].id);
      });
  }, []);

  const handleOptionChange = (index, field, value) => {
    const updated = [...options];
    updated[index][field] = field === "is_correct" ? value === "true" : value;
    setOptions(updated);
  };

  const handleSubmit = async () => {
    const data = {
      question_text: questionText,
      subject: subjectId,
      difficulty,
      correct_count: parseInt(correctCount),
      wrong_count: parseInt(wrongCount),
      options: options,
    };

    try {
      await axios.post("http://localhost:8000/api/add-question/", data);
      alert("✅ Question added successfully!");
      setQuestionText("");
      setOptions([
        { text: "", is_correct: false },
        { text: "", is_correct: false },
        { text: "", is_correct: false },
        { text: "", is_correct: false },
      ]);
      setCorrectCount(0);
      setWrongCount(0);
    } catch (err) {
      console.error(err);
      alert("❌ Error adding question.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-blue-50 via-blue-100 to-blue-50 p-6">
      <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-2xl p-8">
        <div className="flex items-center mb-6 text-blue-700">
          <FaQuestionCircle className="text-3xl mr-3" />
          <h2 className="text-2xl font-bold">Add New Question</h2>
        </div>

        <div className="space-y-4 text-sm text-gray-700">
          <div>
            <label className="block mb-1 font-medium">Question Text</label>
            <textarea
              value={questionText}
              onChange={e => setQuestionText(e.target.value)}
              placeholder="Enter the question here..."
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none resize-none"
              rows={3}
            />
          </div>

          {options.map((opt, index) => (
            <div key={index} className="grid grid-cols-12 gap-3 items-center">
              <div className="col-span-1">
                <input
                  type="radio"
                  name="correct"
                  value="true"
                  checked={opt.is_correct}
                  onChange={() => {
                    const updated = options.map((o, i) => ({
                      ...o,
                      is_correct: i === index
                    }));
                    setOptions(updated);
                  }}
                  className="accent-blue-600"
                />
              </div>
              <div className="col-span-11">
                <input
                  type="text"
                  placeholder={`Option ${index + 1}`}
                  value={opt.text}
                  onChange={e => handleOptionChange(index, "text", e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
                />
              </div>
            </div>
          ))}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 font-medium">Subject</label>
              <select
                value={subjectId}
                onChange={e => setSubjectId(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
              >
                {subjects.map(sub => (
                  <option key={sub.id} value={sub.id}>{sub.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-1 font-medium">Difficulty</label>
              <select
                value={difficulty}
                onChange={e => setDifficulty(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 font-medium">Correct Count</label>
              <input
                type="number"
                value={correctCount}
                onChange={e => setCorrectCount(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block mb-1 font-medium">Wrong Count</label>
              <input
                type="number"
                value={wrongCount}
                onChange={e => setWrongCount(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="text-center mt-6">
            <button
              onClick={handleSubmit}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-full transition duration-200 shadow-md flex items-center justify-center gap-2"
            >
              <FaPlus className="text-white" />
              Add Question
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddQuestionPage;
