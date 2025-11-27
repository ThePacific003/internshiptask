// src/api/axios.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://fakestoreapi.com",
  headers: { "Content-Type": "application/json" }
});

// inject token in header
api.interceptors.request.use((config) => {
  const tokenValue = localStorage.getItem("token");
  if (tokenValue) {
    config.headers.Authorization = `Bearer ${tokenValue}`;
  }
  return config;
});

export default api;
