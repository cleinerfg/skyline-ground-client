import { useMutation } from "@tanstack/react-query";

import { authApi } from "../api/auth.api";
import type { LoginRequest } from "../types/auth.types";
import { tokenStorage } from "@/shared/auth/tokenStorage";

export function useLogin() {
  return useMutation({
    mutationFn: (request: LoginRequest) => authApi.login(request),

    onSuccess: (response) => {
      tokenStorage.set(response.accessToken);
    },
  });
}
