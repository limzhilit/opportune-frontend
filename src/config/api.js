// src/config/api.js
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:9000/api";

export const AUTH_API = `${API_BASE_URL}/auth`;
export const JOBSEEKER_API = `${API_BASE_URL}/jobseeker`;