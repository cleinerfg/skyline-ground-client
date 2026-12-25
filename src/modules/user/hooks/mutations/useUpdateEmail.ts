import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { UpdateEmailRequest } from "../../types/user.types";
import { userApi } from "../../api/user.api";
import { CURRENT_USER_QUERY_KEY } from "../queries/useCurrentUser";

export function useUpdateEmail() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateEmailRequest) => userApi.updateEmail(payload),
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(CURRENT_USER_QUERY_KEY, updatedUser);
    },
  });
}
