import { createBrowserRouter, Navigate } from "react-router-dom";

import { AuthLayout } from "@/app/layout/public/AuthLayout";
import { PublicLayout } from "@/app/layout/public/PublicLayout";
import { AppLayout } from "@/app/layout/app/AppLayout";
import { ProtectedRoute } from "@/app/router/ProtectedRoute";

import LandingPage from "@/pages/public/LandingPage";
import RegisterPage from "@/pages/public/RegisterPage";
import LoginPage from "@/pages/public/LoginPage";

import ExplorePage from "@/pages/app/ExplorePage";
import ProjectsPage from "@/pages/app/ProjectsPage";
import SolicitationsPage from "@/pages/app/SolicitationsPage";
import AccountPage from "@/pages/app/AccountPage";
import RouteNotFoundPage from "@/shared/pages/RouteNotFoundPage";

export const router = createBrowserRouter([
  {
    path: "*",
    element: <RouteNotFoundPage />,
  },
  {
    element: <PublicLayout />,
    children: [
      {
        path: "/",
        element: <LandingPage />,
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
    ],
  },
  {
    path: "/app",
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="explore" replace />,
          },
          {
            path: "explore",
            element: <ExplorePage />,
          },
          {
            path: "projects",
            element: <ProjectsPage />,
          },
          {
            path: "solicitations",
            element: <SolicitationsPage />,
          },
          {
            path: "account",
            element: <AccountPage />,
          },
        ],
      },
    ],
  },
]);
