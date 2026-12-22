import { createBrowserRouter, Navigate } from "react-router-dom";

import { AuthLayout } from "@/app/layout/public/AuthLayout.tsx";
import { PublicLayout } from "@/app/layout/public/PublicLayout.tsx";
import { AppLayout } from "@/app/layout/app/AppLayout.tsx";

import LandingPage from "@/pages/public/LandingPage";
import RegisterPage from "@/pages/public/RegisterPage";
import LoginPage from "@/pages/public/LoginPage";

import ExplorePage from "@/pages/app/ExplorePage";
import ProjectsPage from "@/pages/app/ProjectsPage";
import SolicitationsPage from "@/pages/app/SolicitationsPage";
import AccountPage from "@/pages/app/AccountPage";

export const router = createBrowserRouter([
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
]);
