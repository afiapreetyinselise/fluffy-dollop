import { HeaderPart, type ThemeChoice } from "../../app/layout/HeaderPart";
import { FooterPart } from "../../app/layout/FooterPart";
import { hero, watchedFilms } from "../../content/films";
import { WatchedFilmsSection } from "../watched-films/WatchedFilmsSection";
import "./MoviePageScreen.css";
import "../watched-films/WatchedFilms.css";

export type MoviePageScreenProps = {
  onNavigate?: (path: string) => void;
  theme?: ThemeChoice;
  onThemeChange?: (theme: ThemeChoice) => void;
};

export function MoviePageScreen({ onNavigate, theme, onThemeChange }: MoviePageScreenProps) {
  return (
    <div className="studio-screen-movie-page" data-screen-root="movie-page" style={{ display: "contents" }}>
      <main data-screen="movie-page">
        <HeaderPart onNavigate={onNavigate} theme={theme} onThemeChange={onThemeChange} />

        <section className="ds-band mp-top" id="top">
          <div className="ds-page">
            <div className="mp-sheet">
              <div className="mp-rubric">
                <span className="mp-rubric-label">
                  {hero.rubric}
                  <span>{hero.rubricNote}</span>
                </span>
              </div>
              <div className="mp-body">
                <p className="mp-kicker">{hero.kicker}</p>
                <h1 className="ds-h1 mp-standfirst">{hero.headline}</h1>
                <p className="mp-intro">{hero.intro}</p>
              </div>
            </div>
          </div>
        </section>

        <WatchedFilmsSection films={watchedFilms} />

        <FooterPart onNavigate={onNavigate} />
      </main>
    </div>
  );
}
