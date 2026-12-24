// Ported by Studio from the agreed design .studio/designs/parts/footer.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import "./FooterPart.css";

export function FooterPart({  }: { onNavigate?: (path: string) => void }) {
  return (
    <div className="studio-part-footer" data-part-root="footer" style={{ display: "contents" }}>
      <footer className="mv-footer">
        <div className="ds-bar mv-foot-bar">
          <span className="mv-foot-name" data-sample="owner.name">Noel Ashby</span>
          {" "}
          <span className="mv-foot-note">Keeps the list, one film at a time. Send a film you think belongs on it.</span>
          {" "}
          <span className="ds-spacer" />
          {" "}
          <a className="mv-foot-contact" href="#">Contact</a>
        </div>
      </footer>
    </div>
  );
}
