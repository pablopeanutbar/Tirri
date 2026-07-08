import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to attach Authorization token dynamically
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("tirri_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle expired or invalid tokens automatically
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // If unauthorized, clear local session data and redirect to login
      localStorage.removeItem("tirri_token");
      localStorage.removeItem("tirri_user");
      // Optional: window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default API;
