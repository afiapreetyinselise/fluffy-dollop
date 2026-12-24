import { Fragment, useMemo, useState, type FormEvent, type MouseEvent as ReactMouseEvent } from "react";
import { HeaderPart, type ThemeChoice } from "../../app/layout/HeaderPart";
import { FooterPart } from "../../app/layout/FooterPart";
import {
  MAX_LISTED_FILMS,
  aboutParagraphs,
  owner,
  wantedFilms,
  watchedFilms,
} from "../../content/films";
import "./MoviePageScreen.css";

/** The situations the design shows: the screen as it usually is, then each one drawn. Show the one the real data or request is in. */
export type MoviePageScreenSituation = "normal" | "error" | "done" | "mail-app" | "empty";

type MoviePageScreenProps = {
  situation?: MoviePageScreenSituation;
  onNavigate?: (path: string) => void;
  theme?: ThemeChoice;
  onThemeChange?: (theme: ThemeChoice) => void;
};

type NoticeSituation = "error" | "done" | null;

const STAR_PATH = "M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z";

function clampRating(rating: number) {
  const clamped = Math.max(0, Math.min(5, rating));
  return Math.round(clamped * 2) / 2;
}

function formatScore(rating: number) {
  return clampRating(rating).toFixed(1);
}

function scoreLabel(rating: number) {
  const value = clampRating(rating);
  return `${Number.isInteger(value) ? value : value.toFixed(1)} out of 5`;
}

function Stars({ rating }: { rating: number }) {
  const value = clampRating(rating);
  const fullStars = Math.round(value);
  return (
    <div className="mp-film-stars" title={scoreLabel(value)}>
      {[0, 1, 2, 3, 4].map((index) => (
        <Fragment key={index}>
          {index < fullStars ? (
            <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={STAR_PATH} />
            </svg>
          ) : null}
          {index >= fullStars ? (
            <svg className="mp-star mp-star-empty" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={STAR_PATH} />
            </svg>
          ) : null}
          {" "}
        </Fragment>
      ))}
      <span className="mp-film-score">{formatScore(value)}</span>
    </div>
  );
}

function WatchedList() {
  const films = watchedFilms.slice(0, MAX_LISTED_FILMS);
  if (films.length === 0) {
    return (
      <div className="ds-empty" style={{ marginTop: "calc(24px * var(--space-scale, 1))" }}>
        <div className="ds-empty-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="0" />
            <path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4" />
          </svg>
        </div>
        <p className="ds-text">Nothing watched yet.</p>
        <p className="ds-muted">The owner keeps this list by hand; ask for the first films to be added.</p>
      </div>
    );
  }
  return (
    <div className="mp-films">
      {films.map((film, index) => (
        <article className="mp-film" key={film.id}>
          {film.poster ? (
            <img className="mp-film-poster" src={film.poster} alt={`Poster for ${film.title}`} width={92} height={132} />
          ) : (
            <div className="mp-film-no">
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
          )}
          <div>
            <h3 className="mp-film-title">{film.title}</h3>
            <div className="mp-film-year">{film.year}</div>
            <p className="mp-film-verdict">{film.verdict}</p>
          </div>
          <Stars rating={film.rating} />
        </article>
      ))}
    </div>
  );
}

function WantedList() {
  const films = wantedFilms.slice(0, MAX_LISTED_FILMS);
  if (films.length === 0) {
    return (
      <div className="ds-empty" style={{ marginTop: "calc(24px * var(--space-scale, 1))" }}>
        <div className="ds-empty-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h10" />
          </svg>
        </div>
        <p className="ds-text">Nothing lined up yet.</p>
        <p className="ds-muted">Send in a film below and it may be the first one here.</p>
      </div>
    );
  }
  return (
    <div className="mp-films">
      {films.map((film, index) => (
        <article className="mp-film" key={film.id}>
          {film.poster ? (
            <img className="mp-film-poster" src={film.poster} alt={`Poster for ${film.title}`} width={92} height={132} />
          ) : (
            <div className="mp-film-no">
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
          )}
          <div>
            <h3 className="mp-film-title">{film.title}</h3>
            <div className="mp-film-year">{film.year}</div>
            <p className="mp-film-reason">{film.reason}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function AboutBlock() {
  return (
    <>
      <p className="mp-section-note">Who keeps the list and how films get on it.</p>
      <div className="mp-columns">
        {aboutParagraphs.map((text, index) => (
          <p key={index}>{text}</p>
        ))}
      </div>
      <p className="mp-about-name">{owner.name}</p>
      <div className="mp-button-row">
        <a className="ds-btn" href="#contact" onClick={scrollToContact}>Suggest a film</a>
      </div>
    </>
  );
}

function scrollToContact(event: ReactMouseEvent) {
  event.preventDefault();
  const target = document.getElementById("contact");
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", window.location.pathname + "#contact");
}

function validate(name: string, film: string, message: string) {
  return name.trim().length > 0 && film.trim().length > 0 && message.trim().length > 0;
}

function composeBody(name: string, email: string, message: string) {
  const lines = [message.trim(), "", `From: ${name.trim()}`];
  if (email.trim()) lines.push(`Email: ${email.trim()}`);
  return lines.join("\n");
}

function ContactBlock({
  notice,
  onSubmit,
  onCopy,
}: {
  notice: NoticeSituation;
  onSubmit: (values: { name: string; email: string; film: string; message: string }) => void;
  onCopy: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [film, setFilm] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({ name, email, film, message });
  };

  return (
    <div className="mp-body">
      <h2 className="mp-section-title">Contact and suggestions</h2>
      <p className="mp-section-note">Send in a film you think belongs on the list. The form below opens your own mail app with the message ready to send.</p>
      <div className="mp-contact-row" style={{ marginTop: "calc(24px * var(--space-scale, 1))" }}>
        <span className="mp-contact-address">{owner.email}</span>
        {" "}
        <button className="ds-btn ds-btn-secondary ds-btn-sm" type="button" onClick={onCopy}>Copy address</button>
      </div>
      <div className="mp-form-wrap">
        <p className="mp-form-note">Nothing typed here is stored on the site. Your name, the film and a short message are needed; your email is optional, so that a reply can reach you.</p>
        {notice === "error" ? (
          <section data-state="error">
            <div className="ds-notice ds-notice-danger" role="alert">Add your name, the film and a short message.</div>
          </section>
        ) : null}
        {notice === "done" ? (
          <section data-state="done">
            <div className="ds-notice ds-notice-success" role="status">Your mail app should be open now. Send the message from there.</div>
          </section>
        ) : null}
        <form className="ds-form" onSubmit={handleSubmit} noValidate>
          <div className="ds-form-row">
            <div className="ds-field">
              <label className="ds-label" htmlFor="mp-name">Your name</label>
              {" "}
              <input className="ds-input" id="mp-name" name="name" type="text" maxLength={80} required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="ds-field">
              <label className="ds-label" htmlFor="mp-email">Your email</label>
              {" "}
              <input className="ds-input" id="mp-email" name="email" type="email" maxLength={120} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              {" "}
              <span className="ds-hint">Optional. Only used so a reply can reach you.</span>
            </div>
          </div>
          <div className="ds-field">
            <label className="ds-label" htmlFor="mp-film">Film to suggest</label>
            {" "}
            <input className="ds-input" id="mp-film" name="film" type="text" maxLength={120} required value={film} onChange={(e) => setFilm(e.target.value)} />
          </div>
          <div className="ds-field">
            <label className="ds-label" htmlFor="mp-message">Message</label>
            {" "}
            <textarea className="ds-textarea" id="mp-message" name="message" rows={4} maxLength={500} required value={message} onChange={(e) => setMessage(e.target.value)} />
            {" "}
            <span className="ds-hint">A line or two on why it belongs on the list.</span>
          </div>
          <div className="ds-form-actions">
            <button className="ds-btn" type="submit" data-situation="done">Send suggestion</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function MoviePageScreen({ situation = "normal", onNavigate, theme, onThemeChange }: MoviePageScreenProps) {
  const [notice, setNotice] = useState<NoticeSituation>(null);
  const useEmpty = situation === "empty";
  const activeNotice: NoticeSituation = situation === "error" ? "error" : situation === "normal" || situation === "empty" ? notice : null;

  const handleSubmit = useMemo(
    () =>
      ({ name, email, film, message }: { name: string; email: string; film: string; message: string }) => {
        if (!validate(name, film, message)) {
          setNotice("error");
          return;
        }
        const subject = `Film suggestion: ${film.trim()}`;
        const body = composeBody(name, email, message);
        const href = `mailto:${owner.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = href;
        window.setTimeout(() => setNotice("done"), 0);
      },
    [],
  );

  const handleCopy = useMemo(
    () => () => {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(owner.email).catch(() => undefined);
      }
    },
    [],
  );

  return (
    <div className="studio-screen-movie-page" style={{ display: "contents" }}>
      <main data-screen="movie-page">
        <HeaderPart onNavigate={onNavigate} theme={theme} onThemeChange={onThemeChange} />
        {useEmpty ? (
          <section data-state="empty">
            <section className="ds-band mp-top">
              <div className="ds-page">
                <div className="mp-sheet">
                  <div className="mp-rubric">
                    <span className="mp-rubric-label">Films<span>Kept by hand</span></span>
                  </div>
                  <div className="mp-body">
                    <p className="mp-kicker">What I have watched, and what comes next</p>
                    <h1 className="ds-h1 mp-standfirst">Films I have seen, with a verdict and a rating for each.</h1>
                    <p className="mp-intro">A working list, kept by one person and rewritten when a film earns its place. Read it to pick something for tonight, or send in a film you think belongs here.</p>
                  </div>
                </div>
              </div>
            </section>
            <section className="mp-section" id="watched-empty">
              <div className="ds-page">
                <div className="mp-sheet">
                  <div className="mp-rubric">
                    <span className="mp-rubric-label">Section 01<span>Watched films</span></span>
                  </div>
                  <div className="mp-body-wide">
                    <h2 className="mp-section-title">Watched films</h2>
                    <div className="ds-empty" style={{ marginTop: "calc(24px * var(--space-scale, 1))" }}>
                      <div className="ds-empty-icon">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                          <rect x="3" y="5" width="18" height="14" rx="0" />
                          <path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4" />
                        </svg>
                      </div>
                      <p className="ds-text">Nothing watched yet.</p>
                      <p className="ds-muted">The owner keeps this list by hand; ask for the first films to be added.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="mp-section" id="want-empty">
              <div className="ds-page">
                <div className="mp-sheet">
                  <div className="mp-rubric">
                    <span className="mp-rubric-label">Section 02<span>Want to watch</span></span>
                  </div>
                  <div className="mp-body-wide">
                    <h2 className="mp-section-title">Want to watch</h2>
                    <div className="ds-empty" style={{ marginTop: "calc(24px * var(--space-scale, 1))" }}>
                      <div className="ds-empty-icon">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                          <path d="M4 6h16M4 12h16M4 18h10" />
                        </svg>
                      </div>
                      <p className="ds-text">Nothing lined up yet.</p>
                      <p className="ds-muted">Send in a film below and it may be the first one here.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="mp-section" id="about-empty">
              <div className="ds-page">
                <div className="mp-sheet">
                  <div className="mp-rubric">
                    <span className="mp-rubric-label">Section 03<span>About</span></span>
                  </div>
                  <div className="mp-body-wide">
                    <h2 className="mp-section-title">About</h2>
                    <p className="ds-text">Who keeps the list and how films get on it.</p>
                    <div className="mp-button-row">
                      <a className="ds-btn" href="#contact-empty" onClick={scrollToContact}>Suggest a film</a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="mp-section" id="contact-empty">
              <div className="ds-page">
                <div className="mp-sheet">
                  <div className="mp-rubric">
                    <span className="mp-rubric-label">Section 04<span>Contact</span></span>
                  </div>
                  <div className="mp-body">
                    <h2 className="mp-section-title">Contact and suggestions</h2>
                    <p className="mp-section-note">Send in a film you think belongs on the list. The form below opens your own mail app with the message ready to send.</p>
                    <div className="mp-contact-row" style={{ marginTop: "calc(24px * var(--space-scale, 1))" }}>
                      <span className="mp-contact-address">{owner.email}</span>
                      {" "}
                      <button className="ds-btn ds-btn-secondary ds-btn-sm" type="button" onClick={handleCopy}>Copy address</button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </section>
        ) : null}
        {!useEmpty ? (
          <div>
            <section className="ds-band mp-top" id="top">
              <div className="ds-page">
                <div className="mp-sheet">
                  <div className="mp-rubric">
                    <span className="mp-rubric-label">Films<span>Kept by hand</span></span>
                  </div>
                  <div className="mp-body">
                    <p className="mp-kicker">What I have watched, and what comes next</p>
                    <h1 className="ds-h1 mp-standfirst">Films I have seen, with a verdict and a rating for each.</h1>
                    <p className="mp-intro">A working list, kept by one person and rewritten when a film earns its place. Read it to pick something for tonight, or send in a film you think belongs here.</p>
                  </div>
                </div>
              </div>
            </section>
            <section className="mp-section" id="watched">
              <div className="ds-page">
                <div className="mp-sheet">
                  <div className="mp-rubric">
                    <span className="mp-rubric-label">Section 01<span>Watched films</span></span>
                  </div>
                  <div className="mp-body-wide">
                    <h2 className="mp-section-title">Watched films</h2>
                    <p className="mp-section-note">Films I have seen, in the order I would put them to you, each with a rating out of five and a line on why.</p>
                    <WatchedList />
                  </div>
                </div>
              </div>
            </section>
            <section className="mp-section" id="want-to-watch">
              <div className="ds-page">
                <div className="mp-sheet">
                  <div className="mp-rubric">
                    <span className="mp-rubric-label">Section 02<span>Want to watch</span></span>
                  </div>
                  <div className="mp-body-wide">
                    <h2 className="mp-section-title">Want to watch</h2>
                    <p className="mp-section-note">Films lined up next, in the order they will probably be watched, each with a line on why it is here.</p>
                    <WantedList />
                  </div>
                </div>
              </div>
            </section>
            <section className="mp-section" id="about">
              <div className="ds-page">
                <div className="mp-sheet">
                  <div className="mp-rubric">
                    <span className="mp-rubric-label">Section 03<span>About</span></span>
                  </div>
                  <div className="mp-body-wide">
                    <h2 className="mp-section-title">About</h2>
                    <AboutBlock />
                  </div>
                </div>
              </div>
            </section>
            <section className="mp-section" id="contact">
              <div className="ds-page">
                <div className="mp-sheet">
                  <div className="mp-rubric">
                    <span className="mp-rubric-label">Section 04<span>Contact</span></span>
                  </div>
                  <ContactBlock notice={activeNotice} onSubmit={handleSubmit} onCopy={handleCopy} />
                </div>
              </div>
            </section>
          </div>
        ) : null}
        {situation === "mail-app" ? (
          <section data-state="mail-app">
            <div className="ds-page">
              <div className="ds-notice ds-notice-warning" role="status">Your mail app did not open. Copy the address and write to it from your email.</div>
            </div>
          </section>
        ) : null}
        <FooterPart onNavigate={onNavigate} />
      </main>
    </div>
  );
}
