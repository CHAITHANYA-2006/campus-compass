import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Compass, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "../ThemeProvider";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/academics", label: "Academics" },
  { to: "/campus", label: "Campus" },
  { to: "/clubs", label: "Clubs" },
  { to: "/attendance", label: "Attendance" },
  { to: "/exams", label: "Exams" },
  { to: "/cgpa", label: "CGPA" },
  { to: "/hostel", label: "Hostel Life" },
  { to: "/transport", label: "Transport" },
  { to: "/resources", label: "Resources" },
  { to: "/faq", label: "FAQ" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <header className="sticky top-0 z-50 glass">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-8">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold text-primary hover-scale">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-hero-gradient text-primary-foreground shadow-soft">
            <Compass className="h-5 w-5" />
          </span>
          <span className="hidden sm:block">Campus Compass</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const active = item.to === "/" ? path === "/" : path.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors hover-lift",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="grid h-10 w-10 place-items-center rounded-lg border border-border text-foreground hover:bg-muted transition-colors hover-scale"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          <button
            onClick={() => setOpen(!open)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-border lg:hidden text-foreground hover:bg-muted"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background lg:hidden">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-1 px-4 py-3">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
