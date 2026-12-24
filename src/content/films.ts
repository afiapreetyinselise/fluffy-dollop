export type WatchedFilm = {
  id: string;
  title: string;
  year: number;
  rating: number;
  verdict: string;
  poster?: string;
};

export type WantedFilm = {
  id: string;
  title: string;
  year: number;
  reason: string;
  poster?: string;
};

export type Owner = {
  name: string;
  email: string;
};

export type SectionLink = {
  id: string;
  label: string;
};

export const MAX_LISTED_FILMS = 12;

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

export const watchedFilms: WatchedFilm[] = [
  {
    id: "film-1",
    title: "The Third Man",
    year: 1949,
    rating: 5,
    verdict: "A chase through a wet city, and a friend who was never quite a friend.",
  },
  {
    id: "film-2",
    title: "Past Lives",
    year: 2023,
    rating: 4.5,
    verdict: "Quiet, patient, and quietly devastating about the lives we do not lead.",
  },
  {
    id: "film-3",
    title: "Chungking Express",
    year: 1994,
    rating: 4.5,
    verdict: "Two lonely nights in Hong Kong, told with neon, pineapples and a very fast song.",
  },
  {
    id: "film-4",
    title: "The Grand Budapest Hotel",
    year: 2014,
    rating: 4,
    verdict: "A confection built to a perfect symmetry, and then a cold wind through it.",
  },
  {
    id: "film-5",
    title: "Rear Window",
    year: 1954,
    rating: 4.5,
    verdict: "A room, a courtyard, a pair of binoculars, and the slow proof that something is wrong.",
  },
];

export const wantedFilms: WantedFilm[] = [
  {
    id: "wanted-1",
    title: "Perfect Days",
    year: 2023,
    reason: "Because a film about a clean, ordinary day might be what this month needs.",
  },
  {
    id: "wanted-2",
    title: "Tokyo Story",
    year: 1953,
    reason: "A family film that people keep saying they will see, and then do not.",
  },
  {
    id: "wanted-3",
    title: "Aftersun",
    year: 2022,
    reason: "Held back for a night when there is nothing to do the next morning.",
  },
  {
    id: "wanted-4",
    title: "In the Mood for Love",
    year: 2000,
    reason: "The other Wong Kar-wai, kept for after Chungking Express sinks in.",
  },
  {
    id: "wanted-5",
    title: "Once Upon a Time in the West",
    year: 1968,
    reason: "A long one to save for a Sunday afternoon.",
  },
];

export const aboutParagraphs: string[] = [
  "I keep this list by hand, in a notebook first and here second. A film goes into Watched films once I have seen it to the end, and it gets a rating and a line the same evening, before the week has softened my opinion of it.",
  "Want to watch is shorter on purpose. A film sits there until someone, or something I read, gives me a reason to move it up. Suggestions are welcome, and the ones that arrive by email get read and answered.",
];
