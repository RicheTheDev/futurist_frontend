import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api",
});

const authHeaders = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export const loginRequest = (credentials) => api.post("/login", credentials);
export const registerRequest = (data) => api.post("/register", data);
export const verifyEmailRequest = (data) => api.post("/verify-email", data);

// Routes protégées
export const meRequest = (token) => api.get("/me", authHeaders(token));
export const logoutRequest = (token) => api.post("/logout", null, authHeaders(token));
export const resendOtpApi = (email, token) => api.post("/resend-otp", { email }, authHeaders(token));

export default api;
