import axios from "axios";

import type { ApiError } from "./api.types";
import { tokenStorage } from "@/shared/auth/tokenStorage";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10_000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  if (config.requiresAuth === false) {
    return config;
  }

  const token = tokenStorage.get();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError<ApiError>(error)) {
      const apiError = error.response?.data;

      if (
        apiError?.title === "TOKEN_EXPIRED" ||
        apiError?.title === "TOKEN_INVALID"
      ) {
        tokenStorage.remove();
      }
    }

    return Promise.reject(error);
  },
);
