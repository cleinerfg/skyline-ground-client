import { Outlet } from "react-router-dom";

import AuthenticationRequiredPage from "@/shared/pages/AuthenticationRequiredPage";
import { tokenStorage } from "@/shared/auth/tokenStorage";

export function ProtectedRoute() {
  if (!tokenStorage.hasToken()) {
    return <AuthenticationRequiredPage />;
  }

  return <Outlet />;
}
