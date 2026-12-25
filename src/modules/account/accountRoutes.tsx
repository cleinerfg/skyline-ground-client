import { Navigate, type RouteObject } from "react-router-dom";

import AccountPage from "./pages/AccountPage";
import AccountProfileTab from "./pages/tabs/AccountProfileTab";
import AccountEmailTab from "./pages/tabs/AccountEmailTab";
import AccountPasswordTab from "./pages/tabs/AccountPasswordTab";
import AccountSettingsTab from "./pages/tabs/AccountSettingsTab";

export const accountRoutes: RouteObject = {
  path: "account",
  element: <AccountPage />,
  children: [
    { index: true, element: <Navigate to="profile" replace /> },
    { path: "profile", element: <AccountProfileTab /> },
    { path: "email", element: <AccountEmailTab /> },
    { path: "password", element: <AccountPasswordTab /> },
    { path: "settings", element: <AccountSettingsTab /> },
  ],
};
