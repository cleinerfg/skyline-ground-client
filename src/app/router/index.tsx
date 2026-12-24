import { createBrowserRouter, Navigate } from "react-router-dom";

import { AppLayout } from "@/app/layout/app/AppLayout";
import { ProtectedRoute } from "@/app/router/ProtectedRoute";
import { publicRoutes } from "@/pages/publicRoutes";

import ExplorePage from "@/pages/app/ExplorePage";
import ProjectsPage from "@/pages/app/ProjectsPage";
import SolicitationsPage from "@/pages/app/SolicitationsPage";
import AccountPage from "@/pages/app/AccountPage";
import RouteNotFoundPage from "@/shared/pages/RouteNotFoundPage";

export const router = createBrowserRouter([
  ...publicRoutes,
  {
    path: "/app",
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { index: true, element: <Navigate to="explore" replace /> },
          { path: "explore", element: <ExplorePage /> },
          { path: "projects", element: <ProjectsPage /> },
          { path: "solicitations", element: <SolicitationsPage /> },
          { path: "account", element: <AccountPage /> },
        ],
      },
    ],
  },
  { path: "*", element: <RouteNotFoundPage /> },
]);
