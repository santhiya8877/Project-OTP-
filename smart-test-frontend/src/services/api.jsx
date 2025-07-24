import axios from "axios";

// Create an Axios instance with base URL
const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/", // ✅ Change if your Django backend is on a different port or domain
});

// Add JWT token to headers for all requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;

