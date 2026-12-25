import { api } from "@/lib/api/api";

import type { UpdateEmailRequest, User } from "../types/user.types";

export const userApi = {
  async getCurrentUser(): Promise<User> {
    const { data } = await api.get<User>("/users/me");

    return data;
  },

  async updateEmail(request: UpdateEmailRequest): Promise<User> {
    const { data } = await api.patch<User>("/users/me/email", request);

    return data;
  },
};
