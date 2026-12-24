import { api } from "@/lib/api/api";

import type { User } from "../types/user.types";

export const userApi = {
  async getCurrentUser(): Promise<User> {
    const { data } = await api.get<User>("/users/me");

    return data;
  },
};
