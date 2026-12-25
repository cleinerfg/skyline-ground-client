import { useMutation } from "@tanstack/react-query";

import type { UpdatePasswordRequest } from "../../types/user.types";
import { userApi } from "../../api/user.api";

export function useUpdatePassword() {
  return useMutation({
    mutationFn: (payload: UpdatePasswordRequest) =>
      userApi.updatePassword(payload),
  });
}
