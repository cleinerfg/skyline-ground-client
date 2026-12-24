import { Navigate, type RouteObject } from "react-router-dom";

import { AppLayout } from "../components/layout/app/AppLayout";
import { ProtectedRoute } from "@/app/router/ProtectedRoute";
import ExplorePage from "./ExplorePage";
import ProjectsPage from "./ProjectsPage";
import SolicitationsPage from "./SolicitationsPage";
import AccountPage from "./AccountPage";

export const appRoutes: RouteObject = {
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
};
