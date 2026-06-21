# ABES Blueprint

ABES Blueprint is a frontend-only academic repository for autonomous batch students. It includes separate routes for Home, Subjects, Subject Details, Resource Explorer, PYQs, Bookmarks, and Notices.

## Run locally

Double-click:

```text
OPEN_APP.bat
```

Or run from a terminal:

```bash
npm start
```

Then open `http://localhost:5173`.

## Folder structure

```text
abes-blueprint/
  assets/
    pdfs/
      subject-slug/
        unit1.pdf
        unit2.pdf
        unit3.pdf
        unit4.pdf
        unit5.pdf
        midsem.pdf
        endsem.pdf
        important-questions.pdf
        practical-guide.pdf
        faculty-reference.pdf
  src/
    components/
    data/resources.js
    pages/
    styles/main.css
    utils/
  index.html
  package.json
  server.mjs
```

## Replacing PDFs later

Keep the same filenames inside `assets/pdfs/{subject-slug}/` and replace the sample PDFs with real files. No code changes are required as long as the paths and filenames remain the same.

Resource metadata lives in `src/data/resources.js`. Edit that file when adding new subjects, new resource types, file sizes, or updated dates.
