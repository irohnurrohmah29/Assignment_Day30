import axios from "axios";

const api = axios.create({
  baseURL: "https://dummyjson.com",
});

// Menyisipkan token otomatis ke header untuk endpoint yang diproteksi
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  login: (credentials) => api.post("/auth/login", credentials),
  register: (userData) => api.post("/users/add", userData),
};

export const hospitalService = {
  getUsers: (limit = 6, skip = 0) =>
    api.get(`/users?limit=${limit}&skip=${skip}`),
  getUserDetail: (id) => api.get(`/users/${id}`),
  getMedicalRecords: (userId) => api.get(`/todos?userId=${userId}`), // Adaptasi GET /todos?userId=1
  getHealthArticles: () => api.get("/posts?limit=3"), // Adaptasi GET /posts
};

export default api;
