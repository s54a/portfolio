import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    const systemIsDark = matchMedia("(prefers-color-scheme: dark)").matches;
    root.classList.toggle("dark", next === "dark");
    // Matching the system again means going back to following it.
    if ((next === "dark") === systemIsDark) localStorage.removeItem("theme");
    else localStorage.setItem("theme", next);
  }

  return (
    <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle light and dark theme">
      <Sun className="hidden dark:block" />
      <Moon className="dark:hidden" />
    </Button>
  );
}
