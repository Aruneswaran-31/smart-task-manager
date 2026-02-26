import axios from "axios";

const api = axios.create({
  baseURL: "https://us-central1-smart-task-manager-2be04.cloudfunctions.net/api"
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;