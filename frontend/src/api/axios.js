import axios from "axios";
import { Session } from "../utils/session";

const api = axios.create({
  baseURL: "http://localhost:8000",
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = Session.getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401) {
      Session.clear();

      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;