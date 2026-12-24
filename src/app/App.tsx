import { useCallback, useEffect, useState } from "react";
import { MoviePageScreen } from "../features/movie-page/MoviePageScreen";

type ThemeChoice = "light" | "dark" | "auto";

function applyTheme(choice: ThemeChoice) {
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  const dark = choice === "dark" || (choice === "auto" && prefersDark);
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.dataset.theme = choice;
}

export function App() {
  const [theme, setTheme] = useState<ThemeChoice>(() => {
    const t = document.documentElement.dataset.theme;
    return t === "dark" || t === "auto" ? t : "light";
  });

  useEffect(() => {
    applyTheme(theme);
    try {
      window.localStorage.setItem("theme", theme);
    } catch {
      /* storage unavailable */
    }
    if (theme !== "auto" || !window.matchMedia) return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme("auto");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [theme]);

  const onThemeChange = useCallback((choice: ThemeChoice) => setTheme(choice), []);

  const onNavigate = useCallback((path: string) => {
    const id = path.replace(/^#/, "").replace(/^\//, "");
    if (!id) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    }
  }, []);

  return <MoviePageScreen situation="normal" onNavigate={onNavigate} onThemeChange={onThemeChange} />;
}
