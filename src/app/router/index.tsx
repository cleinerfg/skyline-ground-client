import { createBrowserRouter } from "react-router-dom"

import { AuthLayout } from "@/components/layout/auth-layout"
import { PublicLayout } from "@/components/layout/public-layout"
import { LandingPage } from "@/pages/landing-page"
import { LoginPage } from "@/pages/login-page"
import { RegisterPage } from "@/pages/register-page"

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
])
