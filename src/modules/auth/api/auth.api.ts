import { api } from "@/lib/api/api";

import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
} from "../types/auth.types";

export const authApi = {
  async login(request: LoginRequest): Promise<LoginResponse> {
    const { data } = await api.post<LoginResponse>("/auth/login", request, {
      requiresAuth: false,
    });

    return data;
  },

  async register(request: RegisterRequest): Promise<void> {
    await api.post("/users", request, {
      requiresAuth: false,
    });
  },
};
