import { ThemeProvider } from "@/contexts/theme/ThemeProvider";
import { RouterProvider } from "react-router-dom";
import { router } from "@/app/router";
import { Toaster } from "@/components/ui/toast";

function App() {
  return (
    <ThemeProvider>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}

export default App;
