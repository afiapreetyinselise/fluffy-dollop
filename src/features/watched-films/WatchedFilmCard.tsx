import { clampRating, verdictExcerpt, type WatchedFilm } from "../../content/films";

type WatchedFilmCardProps = {
  film: WatchedFilm;
  position: number;
};

const STAR_PATH =
  "M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z";

function formatPosition(position: number): string {
  return String(position).padStart(2, "0");
}

function StarGlyph({ fill }: { fill: "full" | "half" | "empty" }) {
  if (fill === "full") {
    return (
      <svg className="mp-star" viewBox="0 0 24 24" aria-hidden="true">
        <path d={STAR_PATH} fill="currentColor" />
      </svg>
    );
  }
  if (fill === "half") {
    return (
      <svg className="mp-star mp-star-half" viewBox="0 0 24 24" aria-hidden="true">
        <defs>
          <clipPath id="mp-half-clip">
            <rect x="0" y="0" width="12" height="24" />
          </clipPath>
        </defs>
        <path className="mp-star-base" d={STAR_PATH} fill="currentColor" />
        <path d={STAR_PATH} fill="currentColor" clipPath="url(#mp-half-clip)" />
      </svg>
    );
  }
  return (
    <svg className="mp-star mp-star-empty" viewBox="0 0 24 24" aria-hidden="true">
      <path d={STAR_PATH} fill="currentColor" />
    </svg>
  );
}

export function WatchedFilmCard({ film, position }: WatchedFilmCardProps) {
  const rating = clampRating(film.rating);
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;

  return (
    <article className="mp-film">
      {film.poster ? (
        <img className="mp-film-poster" src={film.poster} alt={`Poster for ${film.title}`} width={92} height={132} loading="lazy" />
      ) : (
        <div className="mp-film-no" aria-hidden="true">
          <span>{formatPosition(position)}</span>
        </div>
      )}
      <div>
        <h3 className="mp-film-title">{film.title}</h3>
        <div className="mp-film-year">{film.year}</div>
        <p className="mp-film-verdict">{verdictExcerpt(film.verdict)}</p>
      </div>
      <div
        className="mp-film-stars"
        role="img"
        aria-label={`${rating} out of 5 stars`}
        title={`${rating} out of 5`}
      >
        {[0, 1, 2, 3, 4].map((index) => (
          <StarGlyph
            key={index}
            fill={index < fullStars ? "full" : index === fullStars && hasHalf ? "half" : "empty"}
          />
        ))}
        <span className="mp-film-score">{rating.toFixed(1)}</span>
      </div>
    </article>
  );
}
