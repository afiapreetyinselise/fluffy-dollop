import "./app/design-kit.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./app/app.css";
import { App } from "./app/App";

const stored = (() => {
  try {
    return window.localStorage.getItem("theme");
  } catch {
    return null;
  }
})();
const theme = stored || "light";
document.documentElement.classList.toggle("dark", theme === "dark");
document.documentElement.dataset.theme = theme;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
