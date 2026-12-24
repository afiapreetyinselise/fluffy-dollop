import { MAX_LISTED_FILMS, watchedSection, type WatchedFilm } from "../../content/films";
import { WatchedFilmCard } from "./WatchedFilmCard";

type WatchedFilmsSectionProps = {
  films: WatchedFilm[];
};

export function WatchedFilmsSection({ films }: WatchedFilmsSectionProps) {
  const listed = films.slice(0, MAX_LISTED_FILMS);

  return (
    <section className="mp-section" id="watched">
      <div className="ds-page">
        <div className="mp-sheet">
          <div className="mp-rubric">
            <span className="mp-rubric-label">
              {watchedSection.rubric}
              <span>{watchedSection.rubricNote}</span>
            </span>
          </div>
          <div className="mp-body-wide">
            <h2 className="mp-section-title">{watchedSection.title}</h2>
            <p className="mp-section-note">{watchedSection.note}</p>

            {listed.length === 0 ? (
              <div className="ds-empty" style={{ marginTop: "calc(24px * var(--space-scale, 1))" }}>
                <div className="ds-empty-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="0" />
                    <path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4" />
                  </svg>
                </div>
                <p className="ds-text">{watchedSection.emptyTitle}</p>
                <p className="ds-muted">{watchedSection.emptyNote}</p>
              </div>
            ) : (
              <div className="mp-films">
                {listed.map((film, index) => (
                  <WatchedFilmCard key={`${film.title}-${film.year}`} film={film} position={index + 1} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
