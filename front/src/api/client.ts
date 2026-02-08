import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_BACK_URL;

export const api = axios.create({
  baseURL: BASE_URL ?? "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.detail ||
      error.response?.data ||
      error.message ||
      "Something went wrong";

    return Promise.reject(new Error(message));
  }
);
