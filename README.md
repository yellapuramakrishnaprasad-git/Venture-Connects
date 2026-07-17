# Venture Connects

A responsive two-sided marketplace concept connecting startup founders with investors — built as a frontend UI/UX prototype.

**Live demo:** https://yellapuramakrishnaprasad-git.github.io/Venture-Connects/

![Venture Connects preview](vc1.jpg)

## What this is

Venture Connects simulates a private network where founders present traction to accredited investors and get matched by shared sector interest. It's a fully interactive frontend — every flow works end-to-end in the browser — but it does **not** have a real backend. There's no database, no authentication server, and no persistent storage. Refreshing the page resets the app's in-memory state. This was intentional: the goal was to design and build a polished, realistic product experience, not a production system.

## Features

- **Unified auth flow** — a single login/signup card with role selection (Entrepreneur / Investor) that routes to the correct dashboard
- **Founder dashboard** — document upload UI (pitch deck, financials, business plan) and company profile form
- **Investor dashboard** — investment focus, check size, accreditation, and track record forms
- **Interests → Search → Matches pipeline** — interests selected on one page pre-filter the directory and feed into a real interest-overlap match-scoring algorithm (not random)
- **Searchable directory** — live filtering by keyword and interest tags, with a proper empty state
- **Responsive design** — mobile hamburger navigation, fluid grid layouts, breakpoints down to 360px
- **Micro-interactions** — toast notifications, animated count-up stats, scroll-reveal transitions, form validation with shake feedback

## Tech stack

Vanilla **HTML, CSS, and JavaScript** — no frameworks, no build step, no dependencies. Chosen deliberately to demonstrate core web fundamentals: DOM manipulation, event handling, CSS Grid/Flexbox, and responsive design without relying on a framework to do the heavy lifting.

Fonts: [Newsreader](https://fonts.google.com/specimen/Newsreader) (display serif), [Inter](https://fonts.google.com/specimen/Inter) (body/UI), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) (data/labels) — loaded via Google Fonts.

## Project structure

```
Venture-Connects/
├── index.html      # Markup for all sections (home, dashboards, search, matches, auth)
├── style.css        # All styling, design tokens, responsive breakpoints
├── script.js        # App logic: navigation, auth, search/filter, matching, animations
├── vc.jpg            # Favicon / brand mark source
└── vc1.jpg           # Hero image
```

## Running locally

No build tools or server required — it's static files.

```bash
git clone https://github.com/yellapuramakrishnaprasad-git/Venture-Connects.git
cd Venture-Connects
open index.html   # or just double-click it, or use a local server like `npx serve`
```

## What's not real (by design)

- Login/signup accepts any email and password — there's no credential verification
- The six profiles in the directory are hardcoded sample data, not a live database
- "Upload," "Save," and "Update" actions show a confirmation toast but don't persist anything
- Nothing survives a page refresh

## What I'd add next

To turn this into a real product, the next step would be a backend (Node/Express or a BaaS like Supabase/Firebase) to handle:

- Real user accounts with hashed passwords and sessions
- A database for founder/investor profiles and the match algorithm
- File storage (e.g. S3) for pitch decks and financial documents
- Access control around sensitive data like accreditation proof and financials

## License

This project is for portfolio/demo purposes.
