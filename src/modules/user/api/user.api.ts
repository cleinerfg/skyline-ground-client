import { api } from "@/lib/api/api";

import type {
  UpdateEmailRequest,
  UpdatePasswordRequest,
  User,
} from "../types/user.types";

export const userApi = {
  async getCurrentUser(): Promise<User> {
    const { data } = await api.get<User>("/users/me");

    return data;
  },

  async updateEmail(request: UpdateEmailRequest): Promise<User> {
    const { data } = await api.patch<User>("/users/me/email", request);

    return data;
  },

  async updatePassword(request: UpdatePasswordRequest): Promise<void> {
    await api.patch<void>("/users/me/password", request);
  },
};
