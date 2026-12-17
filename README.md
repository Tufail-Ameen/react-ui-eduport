# React UI — Eduport

Education-style marketing UI built in React: navbar, course/instructor sections, marketing blocks, feedback carousel, and footer. Practice project focused on layout, components, and Bootstrap polish.

---

## Problem

Landing pages for education products need clear sections (courses, instructors, social proof) without a heavy CMS. This repo is a front-end composition of those sections as reusable React components.

---

## Architecture

```
src/
├── App.js                 # Page composition
├── Components/
│   ├── NavBar.js
│   ├── Trending.js
│   ├── Instructor.js
│   ├── Marketing.js
│   ├── WebDesign.js / Graphicdesign.js / Development.js / Finance.js
│   ├── LimitLess.js
│   ├── ValuableFeedback.js
│   └── Footer.js
└── index.js
```

Single-page CRA app — presentational components composed in `App.js`. No backend.

---

## Stack

| Area | Tech |
|------|------|
| UI | React 18, React Bootstrap, Bootstrap 5 |
| Icons | Font Awesome |
| Carousel | Swiper |
| Tooling | Create React App, npm |

---

## Run

```bash
git clone https://github.com/Tufail-Ameen/react-ui-eduport.git
cd react-ui-eduport
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
```

---

## Live demo

Run locally with `npm start` (no separate hosted demo yet). After install, the CRA dev server *is* the interactive demo.

---

## Screenshots

Open the app after `npm start` to walk the full landing: hero/nav, trending courses, instructors, category sections, feedback, and footer.

---

## Notes

- UI/layout practice — not a full LMS backend.
- Prefer `npm` (`package-lock.json` is the source of truth).
