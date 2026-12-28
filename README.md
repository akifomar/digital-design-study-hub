# Digital Design Study Hub (`2026CSAE101`)

Interactive study web app for **Digital Design (`2026CSAE101`)**, built around a structured **"Do This -> Then This"** roadmap with built-in active-recall drills and digital logic mini-labs.

## Live demo

Published with GitHub Pages at [akifomar.github.io/digital-design-study-hub](https://akifomar.github.io/digital-design-study-hub/).

> On GitHub Pages, progress saves in browser `localStorage`. Running the included local Python server (`server.py`) also persists progress to `data/progress.json` and connects to local course PDFs if present.

## Features

- **35 mini-steps** across Blocks 1–6 with curated watch-first lecture links
- **One-question-at-a-time drill engine** with instant grading, hints, worked solutions, SVG circuit diagrams, progress tracking, and streaks
- **Interactive mini-labs:** 4-variable K-Map builder, Number System / Complement converter, and Hamming `(7,4)` encoder/error detector
- **Full Mock Exam Mode** with timer
- **Printable 2-Page Cheat Sheet** (`Print / Save PDF`)
- **Quiz Me Blind** active-recall flashcard drill

## Project structure

```text
digital-design-study-hub/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── curriculum_b1_b2.js
│   ├── curriculum_b3.js
│   ├── curriculum_b4_b5.js
│   ├── curriculum_b6.js
│   ├── data.js
│   ├── storage.js
│   └── tools.js
├── server.py
├── start.command
├── .gitignore
└── README.md
```

## Run locally

```bash
python3 server.py
```

Then open `http://127.0.0.1:8765`.
