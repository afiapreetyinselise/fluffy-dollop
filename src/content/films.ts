export type SectionLink = {
  id: string;
  label: string;
};

export type Owner = {
  name: string;
  email: string;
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
