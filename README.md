# Tanush Parida portfolio

Frontend-only personal portfolio built with React, Vite, and Three.js. There is no backend or database.

## Run locally

```sh
npm install
npm run dev
```

Create a production bundle with `npm run build`.

## Update the portfolio content

Edit [`src/data/portfolio.js`](src/data/portfolio.js). The timeline, skills globe and tree, internships, coursework, achievements, activities, and interests are generated from those records. Add new entries using the existing object shapes; their reveal transitions apply automatically.

## Accuracy notes

- Resume-based details reflect the supplied resume, whose content describes Tanush as a first-year BBA student and whose PDF metadata is dated December 2026.
- Expected graduation in 2030, skills marked “self-described,” and personal interests come from Tanush’s earlier profile notes.
- “Pass” is preserved for SAT and JEE exactly as written in the resume. Clarify those statuses before using them in a published version.
- The 2023 SOF National Science Olympiad entry is preserved as written, including its “International” rank label.
- Date of birth, street address, and phone numbers from the resume are not displayed on the page. Email and LinkedIn are displayed for professional contact.
- No project links, grades, certificates, or locations beyond those provided were invented.
