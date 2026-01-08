import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { getCookie, removeCookie, setCookie } from "@/lib/cookies";

type Theme = "dark" | "light" | "system";
type ResolvedTheme = Exclude<Theme, "system">;

const DEFAULT_THEME: Theme = "system";
const THEME_COOKIE_NAME = "vite-ui-theme";
const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

const ThemeContext = createContext<any>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const isDashboard = pathname.startsWith("/dashboard");

  const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME);

  // 🔑 sync theme when route changes
  useEffect(() => {
    if (!isDashboard) {
      setThemeState("light");
      return;
    }

    const storedTheme = getCookie(THEME_COOKIE_NAME) as Theme | null;
    setThemeState(storedTheme || DEFAULT_THEME);
  }, [isDashboard]);

  const resolvedTheme = useMemo<ResolvedTheme>(() => {
    if (!isDashboard) return "light";

    if (theme === "system") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }

    return theme;
  }, [theme, isDashboard]);

  useEffect(() => {
    const root = document.documentElement;

    root.classList.remove("light", "dark");
    root.classList.add(resolvedTheme);
  }, [resolvedTheme]);

  const setTheme = (newTheme: Theme) => {
    if (!isDashboard) return;

    setCookie(THEME_COOKIE_NAME, newTheme, THEME_COOKIE_MAX_AGE);
    setThemeState(newTheme);
  };

  const resetTheme = () => {
    removeCookie(THEME_COOKIE_NAME);
    setThemeState(DEFAULT_THEME);
  };

  return (
    <ThemeContext.Provider
      value={{ theme, resolvedTheme, setTheme, resetTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};
