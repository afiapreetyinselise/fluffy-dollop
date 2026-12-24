// Ported by Studio from the agreed design .studio/designs/screens/movie-page.html, at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import { HeaderPart } from "../../app/layout/HeaderPart";
import { FooterPart } from "../../app/layout/FooterPart";
import "./MoviePageScreen.css";

/** The situations the design shows: the screen as it usually is, then each one drawn. Show the one the real data or request is in. */
export type MoviePageScreenSituation = "normal" | "error" | "done" | "mail-app" | "empty";

export function MoviePageScreen({ situation = "normal", onNavigate }: { situation?: MoviePageScreenSituation; onNavigate?: (path: string) => void }) {
  return (
    <div className="studio-screen-movie-page" style={{ display: "contents" }}>
      <main data-screen="movie-page">
        <HeaderPart onNavigate={onNavigate} />
        {situation === "empty" ? (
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
                      <a className="ds-btn" href="#">Suggest a film</a>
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
                      <span className="mp-contact-address" data-sample="Owner.email">films@eleanorhartley.example</span>
                      {" "}
                      <button className="ds-btn ds-btn-secondary ds-btn-sm" type="button">Copy address</button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </section>
        ) : null}
        {situation !== "empty" ? (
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
                    <div className="mp-films">
                      <article className="mp-film">
                        <div className="ds-img mp-film-poster" data-sample="Film#1.poster" />
                        <div>
                          <h3 className="mp-film-title" data-sample="Film#1.title">The Third Man</h3>
                          <div className="mp-film-year" data-sample="Film#1.year">1949</div>
                          <p className="mp-film-verdict" data-sample="Film#1.verdict">A chase through a wet city, and a friend who was never quite a friend.</p>
                        </div>
                        <div className="mp-film-stars" title="5 out of 5">
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <span className="mp-film-score" data-sample="Film#1.rating">5.0</span>
                        </div>
                      </article>
                      <article className="mp-film">
                        <div className="mp-film-no">
                          <span data-sample="">02</span>
                        </div>
                        <div>
                          <h3 className="mp-film-title" data-sample="Film#2.title">Past Lives</h3>
                          <div className="mp-film-year" data-sample="Film#2.year">2023</div>
                          <p className="mp-film-verdict" data-sample="Film#2.verdict">Quiet, patient, and quietly devastating about the lives we do not lead.</p>
                        </div>
                        <div className="mp-film-stars" title="4.5 out of 5">
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <span className="mp-film-score" data-sample="Film#2.rating">4.5</span>
                        </div>
                      </article>
                      <article className="mp-film">
                        <div className="ds-img mp-film-poster" data-sample="Film#3.poster" />
                        <div>
                          <h3 className="mp-film-title" data-sample="Film#3.title">Chungking Express</h3>
                          <div className="mp-film-year" data-sample="Film#3.year">1994</div>
                          <p className="mp-film-verdict" data-sample="Film#3.verdict">Two lonely nights in Hong Kong, told with neon, pineapples and a very fast song.</p>
                        </div>
                        <div className="mp-film-stars" title="4.5 out of 5">
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <span className="mp-film-score" data-sample="Film#3.rating">4.5</span>
                        </div>
                      </article>
                      <article className="mp-film">
                        <div className="mp-film-no">
                          <span data-sample="">04</span>
                        </div>
                        <div>
                          <h3 className="mp-film-title" data-sample="Film#4.title">The Grand Budapest Hotel</h3>
                          <div className="mp-film-year" data-sample="Film#4.year">2014</div>
                          <p className="mp-film-verdict" data-sample="Film#4.verdict">A confection built to a perfect symmetry, and then a cold wind through it.</p>
                        </div>
                        <div className="mp-film-stars" title="4 out of 5">
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star mp-star-empty" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <span className="mp-film-score" data-sample="Film#4.rating">4.0</span>
                        </div>
                      </article>
                      <article className="mp-film">
                        <div className="ds-img mp-film-poster" data-sample="Film#5.poster" />
                        <div>
                          <h3 className="mp-film-title" data-sample="Film#5.title">Rear Window</h3>
                          <div className="mp-film-year" data-sample="Film#5.year">1954</div>
                          <p className="mp-film-verdict" data-sample="Film#5.verdict">A room, a courtyard, a pair of binoculars, and the slow proof that something is wrong.</p>
                        </div>
                        <div className="mp-film-stars" title="4.5 out of 5">
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <span className="mp-film-score" data-sample="Film#5.rating">4.5</span>
                        </div>
                      </article>
                      <article className="mp-film">
                        <div className="mp-film-no">
                          <span data-sample="">06</span>
                        </div>
                        <div>
                          <h3 className="mp-film-title" data-sample="Film#6.title">Synecdoche, New York</h3>
                          <div className="mp-film-year" data-sample="Film#6.year">2008</div>
                          <p className="mp-film-verdict" data-sample="Film#6.verdict">It goes on, and it should. It goes on.</p>
                        </div>
                        <div className="mp-film-stars" title="3.5 out of 5">
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star mp-star-empty" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <span className="mp-film-score" data-sample="Film#6.rating">3.5</span>
                        </div>
                      </article>
                      <article className="mp-film">
                        <div className="ds-img mp-film-poster" data-sample="Film#7.poster" />
                        <div>
                          <h3 className="mp-film-title" data-sample="Film#7.title">Portrait of a Lady on Fire</h3>
                          <div className="mp-film-year" data-sample="Film#7.year">2019</div>
                          <p className="mp-film-verdict" data-sample="Film#7.verdict">A film about looking, and what it costs to be looked at, and the last shot is the whole argument.</p>
                        </div>
                        <div className="mp-film-stars" title="4 out of 5">
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <svg className="mp-star mp-star-empty" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />
                          </svg>
                          {" "}
                          <span className="mp-film-score" data-sample="Film#7.rating">4.0</span>
                        </div>
                      </article>
                    </div>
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
                    <div className="mp-films">
                      <article className="mp-film">
                        <div className="ds-img mp-film-poster" data-sample="Wanted#1.poster" />
                        <div>
                          <h3 className="mp-film-title" data-sample="Wanted#1.title">Perfect Days</h3>
                          <div className="mp-film-year" data-sample="Wanted#1.year">2023</div>
                          <p className="mp-film-reason" data-sample="Wanted#1.reason">Because a film about a clean, ordinary day might be what this month needs.</p>
                        </div>
                      </article>
                      <article className="mp-film">
                        <div className="mp-film-no">
                          <span data-sample="">02</span>
                        </div>
                        <div>
                          <h3 className="mp-film-title" data-sample="Wanted#2.title">Tokyo Story</h3>
                          <div className="mp-film-year" data-sample="Wanted#2.year">1953</div>
                          <p className="mp-film-reason" data-sample="Wanted#2.reason">A family film that people keep saying they will see, and then do not.</p>
                        </div>
                      </article>
                      <article className="mp-film">
                        <div className="ds-img mp-film-poster" data-sample="Wanted#3.poster" />
                        <div>
                          <h3 className="mp-film-title" data-sample="Wanted#3.title">Aftersun</h3>
                          <div className="mp-film-year" data-sample="Wanted#3.year">2022</div>
                          <p className="mp-film-reason" data-sample="Wanted#3.reason">Held back for a night when there is nothing to do the next morning.</p>
                        </div>
                      </article>
                      <article className="mp-film">
                        <div className="mp-film-no">
                          <span data-sample="">04</span>
                        </div>
                        <div>
                          <h3 className="mp-film-title" data-sample="Wanted#4.title">In the Mood for Love</h3>
                          <div className="mp-film-year" data-sample="Wanted#4.year">2000</div>
                          <p className="mp-film-reason" data-sample="Wanted#4.reason">The other Wong Kar-wai, kept for after Chungking Express sinks in.</p>
                        </div>
                      </article>
                      <article className="mp-film">
                        <div className="ds-img mp-film-poster" data-sample="Wanted#5.poster" />
                        <div>
                          <h3 className="mp-film-title" data-sample="Wanted#5.title">Once Upon a Time in the West</h3>
                          <div className="mp-film-year" data-sample="Wanted#5.year">1968</div>
                          <p className="mp-film-reason" data-sample="Wanted#5.reason">A long one to save for a Sunday afternoon.</p>
                        </div>
                      </article>
                      <article className="mp-film">
                        <div className="mp-film-no">
                          <span data-sample="">06</span>
                        </div>
                        <div>
                          <h3 className="mp-film-title" data-sample="Wanted#6.title">The Conversation</h3>
                          <div className="mp-film-year" data-sample="Wanted#6.year">1974</div>
                          <p className="mp-film-reason" data-sample="Wanted#6.reason">Two people have now told me to watch it, in the same week.</p>
                        </div>
                      </article>
                    </div>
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
                    <p className="mp-section-note">Who keeps the list and how films get on it.</p>
                    <div className="mp-columns">
                      <p data-sample="About#1.body">I keep this list by hand, in a notebook first and here second. A film goes into Watched films once I have seen it to the end, and it gets a rating and a line the same evening, before the week has softened my opinion of it.</p>
                      <p data-sample="About#2.body">Want to watch is shorter on purpose. A film sits there until someone, or something I read, gives me a reason to move it up. Suggestions are welcome, and the ones that arrive by email get read and answered.</p>
                    </div>
                    <p className="mp-about-name" data-sample="Owner.name">Kept by Eleanor Hartley</p>
                    <div className="mp-button-row">
                      <a className="ds-btn" href="#">Suggest a film</a>
                    </div>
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
                  <div className="mp-body">
                    <h2 className="mp-section-title">Contact and suggestions</h2>
                    <p className="mp-section-note">Send in a film you think belongs on the list. The form below opens your own mail app with the message ready to send.</p>
                    <div className="mp-contact-row" style={{ marginTop: "calc(24px * var(--space-scale, 1))" }}>
                      <span className="mp-contact-address" data-sample="Owner.email">films@eleanorhartley.example</span>
                      {" "}
                      <button className="ds-btn ds-btn-secondary ds-btn-sm" type="button">Copy address</button>
                    </div>
                    <div className="mp-form-wrap">
                      <p className="mp-form-note">Nothing typed here is stored on the site. Your name, the film and a short message are needed; your email is optional, so that a reply can reach you.</p>
                      {situation === "error" ? (
                        <section data-state="error">
                          <div className="ds-notice ds-notice-danger" role="alert">Add your name, the film and a short message.</div>
                        </section>
                      ) : null}
                      {situation === "done" ? (
                        <section data-state="done">
                          <div className="ds-notice ds-notice-success" role="status">Your mail app should be open now. Send the message from there.</div>
                        </section>
                      ) : null}
                      {situation === "mail-app" ? (
                        <section data-state="mail-app">
                          <div className="ds-notice ds-notice-warning" role="status">Your mail app did not open. Copy the address and write to it from your email.</div>
                        </section>
                      ) : null}
                      <form className="ds-form">
                        <div className="ds-form-row">
                          <div className="ds-field">
                            <label className="ds-label" htmlFor="mp-name">Your name</label>
                            {" "}
                            <input className="ds-input" id="mp-name" name="name" type="text" maxLength={80} required autoComplete="name" />
                          </div>
                          <div className="ds-field">
                            <label className="ds-label" htmlFor="mp-email">Your email</label>
                            {" "}
                            <input className="ds-input" id="mp-email" name="email" type="email" maxLength={120} autoComplete="email" />
                            {" "}
                            <span className="ds-hint">Optional. Only used so a reply can reach you.</span>
                          </div>
                        </div>
                        <div className="ds-field">
                          <label className="ds-label" htmlFor="mp-film">Film to suggest</label>
                          {" "}
                          <input className="ds-input" id="mp-film" name="film" type="text" maxLength={120} required />
                        </div>
                        <div className="ds-field">
                          <label className="ds-label" htmlFor="mp-message">Message</label>
                          {" "}
                          <textarea className="ds-textarea" id="mp-message" name="message" rows={4} maxLength={500} required />
                          {" "}
                          <span className="ds-hint">A line or two on why it belongs on the list.</span>
                        </div>
                        <div className="ds-form-actions">
                          <button className="ds-btn" type="submit" data-situation="done">Send suggestion</button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        ) : null}
        <FooterPart onNavigate={onNavigate} />
      </main>
    </div>
  );
}
