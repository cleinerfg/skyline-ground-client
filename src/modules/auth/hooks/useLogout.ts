import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { CURRENT_USER_QUERY_KEY } from "@/modules/user/hooks/queries/useCurrentUser";
import { tokenStorage } from "@/shared/auth/tokenStorage";

export function useLogout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return () => {
    tokenStorage.remove();
    queryClient.removeQueries({ queryKey: CURRENT_USER_QUERY_KEY });
    navigate("/login", { replace: true });
  };
}
