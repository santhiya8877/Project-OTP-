// src/pages/Admin/EditQuestionPage.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const EditQuestionPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [questionText, setQuestionText] = useState('');
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctIndex, setCorrectIndex] = useState(null);
  const [difficulty, setDifficulty] = useState("easy");
  const [subject, setSubject] = useState(1);

  useEffect(() => {
    axios.get(`http://localhost:8000/api/question/${id}/`)
      .then(res => {
        const data = res.data;
        setQuestionText(data.question_text);
        setDifficulty(data.difficulty);
        setSubject(data.subject);
        setOptions(data.options.map(opt => opt.text));
        setCorrectIndex(data.options.findIndex(opt => opt.is_correct));
      })
      .catch(console.error);
  }, [id]);

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = () => {
    const updatedData = {
      question_text: questionText,
      subject,
      difficulty,
      options: options.map((text, i) => ({
        text,
        is_correct: i === correctIndex
      }))
    };
    axios.put(`http://localhost:8000/api/question/${id}/`, updatedData)
      .then(() => {
        alert("Question updated!");
        navigate("/admin/questions"); // Or wherever you want
      })
      .catch(err => {
        console.error(err);
        alert("Update failed");
      });
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-xl rounded-xl mt-10">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">Edit Question</h2>

      <input
        value={questionText}
        onChange={e => setQuestionText(e.target.value)}
        placeholder="Question Text"
        className="w-full mb-3 p-2 border border-gray-300 rounded"
      />

      {options.map((opt, index) => (
        <div key={index} className="mb-2 flex items-center gap-2">
          <input
            type="radio"
            name="correct"
            checked={correctIndex === index}
            onChange={() => setCorrectIndex(index)}
          />
          <input
            value={opt}
            onChange={e => handleOptionChange(index, e.target.value)}
            placeholder={`Option ${index + 1}`}
            className="flex-1 p-2 border border-gray-300 rounded"
          />
        </div>
      ))}

      <select
        value={difficulty}
        onChange={e => setDifficulty(e.target.value)}
        className="w-full p-2 border rounded mb-3"
      >
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
      >
        Update Question
      </button>
    </div>
  );
};

export default EditQuestionPage;
