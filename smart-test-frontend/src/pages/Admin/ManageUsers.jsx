import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { FaSearch, FaUserCircle } from "react-icons/fa";
import "../../styles/ManageUsers.css";

const ManageUsers = () => {
  const [allUsers, setAllUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [genderFilter, setGenderFilter] = useState("All");

  useEffect(() => {
    api.get("all-users/")
      .then((res) => setAllUsers(res.data))  // ✅ FIXED: Correct state setter
      .catch((err) => console.error("User fetch error:", err));
  }, []);

  const filteredUsers = allUsers.filter((user) => {
    const username = user.username?.toLowerCase() || "";
    const searchMatch = username.includes(searchTerm.toLowerCase());

    const gender = user.profile?.gender || "Other";
    const genderMatch = genderFilter === "All" || gender === genderFilter;

    return searchMatch && genderMatch;
  });

  return (
    <div className="manage-users-container">
      <h2>Manage Users</h2>

      <div className="user-controls">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by username"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="gender-filter"
          value={genderFilter}
          onChange={(e) => setGenderFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="user-card-grid">
        {filteredUsers.map((user) => (
          <div className="user-card" key={user.id}>
            {user.profile?.image ? (
              <img src={`http://localhost:8000${user.profile.image}`} alt="Profile" />
            ) : (
              <FaUserCircle className="user-icon" />
            )}
            <div className="user-info">
              <h3>{user.username}</h3>
              <p>{user.profile?.first_name} {user.profile?.last_name}</p>
              <p className="user-gender">{user.profile?.gender}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageUsers;
