import axios from "axios";

// Where the API lives.
// - In development VITE_API_URL is unset, so we use "/api" and the Vite dev
//   proxy forwards it to localhost:5000.
// - In production set VITE_API_URL to your deployed backend origin
//   (e.g. https://mern-todo-api.onrender.com) and requests go straight there.
const baseURL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL.replace(/\/$/, "")}/api`
  : "/api";

const api = axios.create({ baseURL });

// Attach the saved JWT to every request, if present.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If the server ever rejects our token, clear it and bounce to login.
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      if (!window.location.pathname.startsWith("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default api;
