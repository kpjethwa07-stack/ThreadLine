
import axios from "axios";

const defaultBaseUrl = import.meta.env.DEV
  ? "https://issue-flow-hc3p-git-feature-ai-chatbot-kpjethwa07-1323.vercel.app/api"
  : "https://issue-flow-hc3p.vercel.app/api";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || defaultBaseUrl,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
