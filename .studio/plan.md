# Plan 1 · First version

One page that shows the films you have watched with a rating and a line on each, the films lined up next, and a way for a visitor to suggest one.

**The plan as its people wrote it**: build what it says, as it says it.

## What changes

- **Top of the page**: a headline and a line saying what the list is, with links that jump to each section.
- **Watched films**: the films you have seen, each with a star rating and a one-line verdict.
- **Want to watch**: the films lined up next, each with one line on why it is on the list.
- **About**: a short note on who keeps the list and how a film gets on it, ending in a **Suggest a film** button.
- **Contact**: a form where a visitor suggests a film, opening their own mail app with the message ready to send, plus your email address.

## How it works

### A visitor

1. Opens the page and sees the headline, the intro line and the links in the top bar.
2. Taps **Watched films** or scrolls to read each film with its poster, year, stars and verdict.
3. Taps **Want to watch** to see what is lined up next and why.
4. Taps **About** to read who keeps the list, then taps **Suggest a film** to jump to **Contact**.
5. Fills in **Your name**, **Your email**, **Film to suggest** and **Message**, then taps **Send suggestion**.
6. Their mail app opens with the film's title in the subject line; they send it from there.
7. If the mail app does not open, they copy the email address shown and write from their own mail app.

## What Studio assumed

- Each list holds up to 12 films, in the order you give, with a verdict or reason line of at most 120 characters.
- The page opens with a few starter films Studio picked, to be replaced by your own list.
- Suggestions go to your own email address, which the build needs.
- A star rating runs from 0 to 5 stars in half-star steps.
- The page is in English.

**What it must do**: each is checked when it is built.
- MV-01 AC1: When a visitor taps **Want to watch** in the top bar on a phone, the page scrolls to the Want to watch section.
- MV-01 AC2: When a visitor scrolls down past the top section, the top bar stays at the top of the screen with the same links.
- MV-02 AC1: When a visitor opens the Watched films section, each film shows its title, year, star rating and verdict, and a poster where the owner supplied one.
- MV-02 AC2: When the owner has given 14 films for the section, the page lists the first 12 in the owner's order.
- MV-03 AC1: When a visitor opens the Want to watch section, each film shows its title, year and one line on why it is on the list.
- MV-03 AC2: When the owner has given 15 films for the section, the page lists the first 12 in the owner's order.
- MV-04 AC1: When a visitor opens the About section, they see the name of whoever keeps the list, up to two paragraphs, and a **Suggest a film** button.
- MV-04 AC2: When a visitor taps **Suggest a film** in the About section, the page scrolls to the Contact section.
- MV-05 AC1: When a visitor fills **Your name**, **Film to suggest** and **Message** and taps **Send suggestion**, their mail app opens a new message addressed to the owner's email with 'Film suggestion: ' and the film's title in the subject line.
- MV-05 AC2: When a visitor taps **Send suggestion** with **Your name** empty, they see 'Add your name, the film and a short message.'

**What this plan does**
- Adds MV-01 The page and its top bar
- Adds MV-02 Watched films
- Adds MV-03 Want to watch
- Adds MV-04 About the list
- Adds MV-05 Contact and suggestions

**Build steps**
- [ ] **T01 The page, top bar and headline** — Covers MV-01 (The page and its top bar). Done when MV-01 AC1–AC2 hold
- [ ] **T02 The watched films list** — Covers MV-02 (Watched films). Done when MV-02 AC1–AC2 hold
- [ ] **T03 The want to watch list** — Covers MV-03 (Want to watch). Done when MV-03 AC1–AC2 hold
- [ ] **T04 About section and the suggestion form** — Covers MV-04 (About the list), MV-05 (Contact and suggestions). Done when MV-04 AC1–AC2 and MV-05 AC1–AC2 hold

This run builds T01, T02, T03, T04, one step at a time: Studio gives you each step when the one before it is done.
