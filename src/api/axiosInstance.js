import axios from "axios";
import { toast } from "react-toastify";

export const api = axios.create({
  baseURL: "http://localhost:3000",
});

// attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err.response?.status;
    const message = err.response?.data?.message;

    if (
      status === 401 &&
      status === 403 &&
      (message === "Invalid or expired token" || message === "Invalid token")
    ) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    toast.error(message || "Server error");
    return Promise.reject(err);
  }
);
