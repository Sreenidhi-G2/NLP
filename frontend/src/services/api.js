import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "/api",
  timeout: 15000,
});

// Add request interceptor for session tracking
API.interceptors.request.use((config) => {
  const sessionId = localStorage.getItem("sessionId") || generateSessionId();
  localStorage.setItem("sessionId", sessionId);
  config.headers["x-session-id"] = sessionId;
  return config;
});

const generateSessionId = () =>
  Math.random().toString(36).substring(2) + Date.now().toString(36);

export const musicAPI = {
  recommend: (text, limit = 8) =>
    API.post("/music/recommend", {
      text,
      limit,
      sessionId: localStorage.getItem("sessionId"),
    }),

  detectEmotion: (text) => API.post("/emotion/detect", { text }),

  getHistory: (page = 1) =>
    API.get("/history", {
      params: { sessionId: localStorage.getItem("sessionId"), page },
    }),

  submitFeedback: (historyId, feedback) =>
    API.patch(`/history/${historyId}/feedback`, { feedback }),

  deleteHistory: (historyId) => API.delete(`/history/${historyId}`),
};
