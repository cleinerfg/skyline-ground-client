import type { RouteObject } from "react-router-dom";

import { AuthLayout } from "../components/layout/public/AuthLayout";
import { PublicLayout } from "../components/layout/public/PublicLayout";
import LandingPage from "./LandingPage";
import LoginPage from "./LoginPage";
import RegisterPage from "./RegisterPage";

export const publicRoutes: RouteObject[] = [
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
];
