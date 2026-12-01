import { ThemeProvider } from "@/contexts/theme-provider.tsx";
import { RouterProvider } from "react-router-dom";
import { router } from "@/app/router";

function App() {
    return (
        <ThemeProvider defaultTheme="dark" storageKey="skyline-ground-theme">
            <RouterProvider router={router} />
        </ThemeProvider>
    )
}

export default App