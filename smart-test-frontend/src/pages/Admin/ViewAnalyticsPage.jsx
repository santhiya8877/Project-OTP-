import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  AreaChart,
  Area,
} from "recharts";
import "../../styles/ViewAnalyticsPage.css";

const COLORS = ["#FF69B4", "#00BFFF", "#FFA500"];

const ViewAnalyticsPage = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/get-analytics/")
      .then((response) => {
        setAnalyticsData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching analytics:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-10 text-xl font-medium">
        Loading analytics...
      </div>
    );
  }

  if (!analyticsData || !analyticsData.results) {
    return (
      <div className="text-center mt-10 text-xl text-red-600">
        No data found!
      </div>
    );
  }

  const {
    easy_questions,
    medium_questions,
    hard_questions,
    total_questions,
    results,
  } = analyticsData;

  const pieChartData = [
    { name: "Easy", value: easy_questions },
    { name: "Medium", value: medium_questions },
    { name: "Hard", value: hard_questions },
  ];

  const barChartData = [
    {
      name: "Questions",
      Easy: easy_questions,
      Medium: medium_questions,
      Hard: hard_questions,
    },
  ];

  const areaChartData = [
    { name: "Easy", value: easy_questions },
    { name: "Medium", value: medium_questions },
    { name: "Hard", value: hard_questions },
  ];

  const filteredResults = results.filter((res) =>
    res.user.toString().includes(searchTerm)
  );

  return (
    <div className="view-analytics-container">
      <h2 className="text-3xl font-bold text-center mb-6 text-indigo-700">
        📊 Admin Question Analytics
      </h2>

      {/* 3 Charts Row */}
      <div className="chart-section">
        {/* Doughnut */}
        <div className="chart-card">
          <h3 className="chart-title">Doughnut Chart</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieChartData}
                dataKey="value"
                nameKey="name"
                outerRadius={80}
                innerRadius={40}
                label
              >
                {pieChartData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar */}
        <div className="chart-card">
          <h3 className="chart-title">Bar Chart</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Easy" fill="#FF69B4" />
              <Bar dataKey="Medium" fill="#00BFFF" />
              <Bar dataKey="Hard" fill="#FFA500" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Area */}
        <div className="chart-card">
          <h3 className="chart-title">Area Chart</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={areaChartData}>
              <defs>
                <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" />
              <YAxis />
              <CartesianGrid strokeDasharray="3 3" />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#8884d8"
                fillOpacity={1}
                fill="url(#colorArea)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="card pink">Total Questions: {total_questions}</div>
        <div className="card blue">Easy: {easy_questions}</div>
        <div className="card skyblue">Medium: {medium_questions}</div>
        <div className="card orange">Hard: {hard_questions}</div>
      </div>

      {/* User Table with Search */}
      <div className="user-table-section">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          👤 Registered Users
        </h3>
        <input
          type="text"
          placeholder="Filter by User ID..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="overflow-x-auto">
          <table className="user-table">
           <thead>
  <tr>
    <th>User ID</th>
   
    <th>Correct</th>
    <th>Incorrect</th>
  </tr>
</thead>
<tbody>
  {filteredResults.map((res) => (
    <tr key={res.user}>
      <td>{res.user}</td>
      
      <td>{res.correct_answers}</td>
      <td>{res.incorrect_answers}</td>
    </tr>
  ))}
</tbody>

          </table>
        </div>
      </div>
    </div>
  );
};

export default ViewAnalyticsPage;
