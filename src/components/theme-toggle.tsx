import {Moon, Sun} from "lucide-react"
import {Button} from "@/components/ui/button"
import {useTheme} from "@/hooks/use-theme"

export function ThemeToggle() {
    const {theme, setTheme} = useTheme()

    function handleToggle() {
        const isDark =
            theme === "dark" ||
            (theme === "system" &&
                window.matchMedia("(prefers-color-scheme: dark)").matches)

        setTheme(isDark ? "light" : "dark")
    }

    return (
        <Button
            variant="outline"
            size="icon"
            onClick={handleToggle}
            aria-label="Toggle theme"
        >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0"/>
            <Moon
                className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100"/>
            <span className="sr-only">Toggle Theme</span>
        </Button>
    )
}