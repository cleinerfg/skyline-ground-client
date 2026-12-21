import { ThemeProvider } from "@/contexts/theme-provider.tsx";
import { RouterProvider } from "react-router-dom";
import { router } from "@/app/router";
import { Toaster } from "@/components/ui/toast";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="skyline-ground-theme">
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}

export default App;
