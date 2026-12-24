import type { MouseEvent } from "react";
import { owner } from "../../content/films";
import "./FooterPart.css";

export function FooterPart({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const goToContact = (event: MouseEvent) => {
    event.preventDefault();
    const target = document.getElementById("contact");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    onNavigate?.("contact");
  };
  return (
    <div className="studio-part-footer" data-part-root="footer" style={{ display: "contents" }}>
      <footer className="mv-footer">
        <div className="ds-bar mv-foot-bar">
          <span className="mv-foot-name">{owner.name}</span>
          {" "}
          <span className="mv-foot-note">Keeps the list, one film at a time. Send a film you think belongs on it.</span>
          {" "}
          <span className="ds-spacer" />
          {" "}
          <a className="mv-foot-contact" href="#contact" onClick={goToContact}>Contact</a>
        </div>
      </footer>
    </div>
  );
}
