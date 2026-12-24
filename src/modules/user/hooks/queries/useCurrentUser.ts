import { useQuery } from "@tanstack/react-query";

import { tokenStorage } from "@/shared/auth/tokenStorage";

import { userApi } from "../../api/user.api";

export const CURRENT_USER_QUERY_KEY = ["current-user"];

export function useCurrentUser() {
  return useQuery({
    queryKey: CURRENT_USER_QUERY_KEY,
    queryFn: userApi.getCurrentUser,
    enabled: Boolean(tokenStorage.get()),
  });
}
