import { useEffect, useState, type MouseEvent } from "react";
import { sectionLinks } from "../../content/films";
import "./HeaderPart.css";

export type ThemeChoice = "light" | "dark" | "auto";

type HeaderPartProps = {
  onNavigate?: (path: string) => void;
  theme?: ThemeChoice;
  onThemeChange?: (theme: ThemeChoice) => void;
};

const THEME_OPTIONS: { value: ThemeChoice; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "auto", label: "Auto" },
];

function ThemeSwitch({ theme, onThemeChange, className }: { theme: ThemeChoice; onThemeChange?: (theme: ThemeChoice) => void; className?: string }) {
  return (
    <div className={`ds-theme-switch${className ? ` ${className}` : ""}`} role="group" aria-label="Colour mode">
      {THEME_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={theme === option.value ? "ds-active" : undefined}
          aria-label={option.label}
          aria-pressed={theme === option.value}
          onClick={() => onThemeChange?.(option.value)}
        >
          {option.value === "light" ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          ) : null}
          {option.value === "dark" ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
              <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
            </svg>
          ) : null}
          {option.value === "auto" ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
              <circle cx="12" cy="12" r="8" />
              <path d="M12 4v16" />
              <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
            </svg>
          ) : null}
        </button>
      ))}
    </div>
  );
}

function jumpTo(event: MouseEvent, id: string) {
  event.preventDefault();
  const details = event.currentTarget.closest("details");
  if (details) details.open = false;
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", window.location.pathname + `#${id}`);
  }
}

export function HeaderPart({ onNavigate, theme = "light", onThemeChange }: HeaderPartProps) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.3;
      let current = "";
      for (const link of sectionLinks) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= line) current = link.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const goHome = (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate("/");
  };

  const renderLinks = () =>
    sectionLinks.map((link) => (
      <a
        key={link.id}
        href={`#${link.id}`}
        className={active === link.id ? "mv-current" : undefined}
        aria-current={active === link.id ? "true" : undefined}
        onClick={(event) => jumpTo(event, link.id)}
      >
        {link.label}
      </a>
    ));

  return (
    <div className="studio-part-header" data-part-root="header" style={{ display: "contents" }}>
      <header className="mv-header">
        <div className="ds-bar mv-bar">
          <div className="mv-masthead">
            <a href="/" className="mv-name" data-goto="movie-page" onClick={goHome}>The movie page</a>
            {" "}
            <span className="mv-rule" aria-hidden="true" />
          </div>
          <nav className="mv-links ds-only-wide" aria-label="Sections of the page">
            {renderLinks()}
          </nav>
          <span className="ds-spacer" />
          <ThemeSwitch theme={theme} onThemeChange={onThemeChange} className="ds-only-wide" />
          <a className="ds-btn ds-btn-sm mv-suggest" href="#contact" onClick={(event) => jumpTo(event, "contact")}>Suggest a film</a>
          <details className="ds-menu ds-only-narrow">
            <summary className="ds-menu-button" aria-label="Open the menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <div className="ds-menu-list">
              {renderLinks()}
              <ThemeSwitch theme={theme} onThemeChange={onThemeChange} />
            </div>
          </details>
        </div>
      </header>
    </div>
  );
}
