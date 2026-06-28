import axios from "axios";

const getBaseURL = () => {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }
  return ""; // Used only for dev with Vite proxy
};

const api = axios.create({
  baseURL: getBaseURL(),
  headers: {
    "Content-Type": "application/json",
  },
});

export const taskAPI = {
  getTasks: (params) => api.get("/api/tasks", { params }),
  getTask: (id) => api.get(`/api/tasks/${id}`),
  createTask: (data) => api.post("/api/tasks", data),
  updateTask: (id, data) => api.put(`/api/tasks/${id}`, data),
  deleteTask: (id) => api.delete(`/api/tasks/${id}`),
  getStats: () => api.get("/api/tasks/stats"),
};

export default api;