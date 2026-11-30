import {ThemeProvider} from "@/contexts/theme-provider.tsx";

function App() {
    return (
        <ThemeProvider defaultTheme="dark" storageKey="skyline-ground-theme">
            <h1>Skyline Ground</h1>
        </ThemeProvider>
    )
}

export default App