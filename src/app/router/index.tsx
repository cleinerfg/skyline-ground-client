import { createBrowserRouter } from "react-router-dom";

import { publicRoutes } from "@/pages/publicRoutes";
import { appRoutes } from "@/modules/appRoutes";

import RouteNotFoundPage from "@/shared/pages/RouteNotFoundPage";

export const router = createBrowserRouter([
  ...publicRoutes,
  appRoutes,
  { path: "*", element: <RouteNotFoundPage /> },
]);
