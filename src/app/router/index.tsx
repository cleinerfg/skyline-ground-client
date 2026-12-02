import { createBrowserRouter } from "react-router-dom";

import { AuthLayout } from "@/app/layout/public/AuthLayout.tsx";
import { PublicLayout } from "@/app/layout/public/PublicLayout.tsx";
import LandingPage from "@/pages/public/LandingPage";
import { LoginPage } from "@/pages/public/LoginPage";
import { RegisterPage } from "@/pages/public/RegisterPage";

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [{ path: "/", element: <LandingPage /> }],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
    ],
  },
]);
