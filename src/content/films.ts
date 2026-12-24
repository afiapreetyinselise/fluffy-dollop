export type SectionLink = {
  id: string;
  label: string;
};

export type Owner = {
  name: string;
  email: string;
};

export type HalfStarRating = 0 | 0.5 | 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5;

export type WatchedFilm = {
  title: string;
  year: number;
  rating: number;
  verdict: string;
  poster?: string;
};

export type FilmTextLimits = {
  verdict: number;
};

export const owner: Owner = {
  name: "Kept by Eleanor Hartley",
  email: "films@eleanorhartley.example",
};

export const sectionLinks: SectionLink[] = [
  { id: "watched", label: "Watched films" },
  { id: "want-to-watch", label: "Want to watch" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const hero = {
  rubric: "Films",
  rubricNote: "Kept by hand",
  kicker: "What I have watched, and what comes next",
  headline: "Films I have seen, with a verdict and a rating for each.",
  intro:
    "A working list, kept by one person and rewritten when a film earns its place. Read it to pick something for tonight, or send in a film you think belongs here.",
};

export const watchedSection = {
  rubric: "Section 01",
  rubricNote: "Watched films",
  title: "Watched films",
  note: "Films I have seen, in the order I would put them to you, each with a rating out of five and a line on why.",
  emptyTitle: "Nothing watched yet.",
  emptyNote: "The owner keeps this list by hand; ask for the first films to be added.",
};

export const MAX_LISTED_FILMS = 12;
export const MAX_VERDICT_LENGTH: FilmTextLimits["verdict"] = 120;

export const watchedFilms: WatchedFilm[] = [
  {
    title: "The Third Man",
    year: 1949,
    rating: 5,
    verdict: "A chase through a wet city, and a friend who was never quite a friend.",
  },
  {
    title: "Past Lives",
    year: 2023,
    rating: 4.5,
    verdict: "Quiet, patient, and quietly devastating about the lives we do not lead.",
  },
  {
    title: "Chungking Express",
    year: 1994,
    rating: 4.5,
    verdict: "Two lonely nights in Hong Kong, told with neon, pineapples and a very fast song.",
  },
  {
    title: "The Grand Budapest Hotel",
    year: 2014,
    rating: 4,
    verdict: "A confection built to a perfect symmetry, and then a cold wind through it.",
  },
  {
    title: "Rear Window",
    year: 1954,
    rating: 4.5,
    verdict: "A room, a courtyard, a pair of binoculars, and the slow proof that something is wrong.",
  },
  {
    title: "Synecdoche, New York",
    year: 2008,
    rating: 3.5,
    verdict: "It goes on, and it should. It goes on.",
  },
  {
    title: "Portrait of a Lady on Fire",
    year: 2019,
    rating: 4,
    verdict: "A film about looking, and what it costs to be looked at, and the last shot is the whole argument.",
  },
];

export function clampRating(rating: number): HalfStarRating {
  const bounded = Math.min(5, Math.max(0, Number.isFinite(rating) ? rating : 0));
  return (Math.round(bounded * 2) / 2) as HalfStarRating;
}

export function verdictExcerpt(verdict: string): string {
  const clean = verdict.trim();
  if (clean.length <= MAX_VERDICT_LENGTH) return clean;
  return `${clean.slice(0, MAX_VERDICT_LENGTH - 1).trimEnd()}...`;
}
