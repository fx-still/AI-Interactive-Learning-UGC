# LearnSpace

LearnSpace is an interactive textbook community prototype. Browse and save textbooks, manage your own collection, and work through a live linear programming example.

## Features

- **Community** — Search by title, subject, or author. Combine subject and academic-level filters, sort by likes, title, or publication date, and bookmark books for later.
- **My Library** — Use Created, Saved, and Published to manage your collection. Publishing a draft adds it to Community. Unpublishing removes it from the catalog.
- **Interactive textbook** — *The Life of a Linear Program* includes four modules covering feasible-region geometry, the simplex method, duality bounds, and shadow prices. The reader includes live charts, adjustable parameters, and self-check exercises.

## Run locally

Clone the repository and start the Vite app from the integration branch:

```bash
git clone --branch learnspace-integration https://github.com/fx-still/AI-Interactive-Learning-UGC.git
cd AI-Interactive-Learning-UGC/frontend
npm ci
npm run dev
```

Open the local URL Vite prints. In **My Library → Created**, open **The Life of a Linear Program**. Try moving the slider in the geometry module or advancing a simplex pivot. The same textbook is searchable in **Community**.

To verify the reader’s calculations, append `?selftest=1` to the reader URL. To build and preview the production site, run `npm run build` and then `npm run preview` from `frontend/`.

## Deployment

| Setting | Value |
| --- | --- |
| Branch | `learnspace-integration` |
| Root directory | `frontend` |
| Build command | `npm run build` |
| Output directory | `dist` |

The build includes both the Community app and the textbook at `/textbook-demo/index.html`. For the default `/create` and `/textbooks/:id` handoff pages, configure the host to serve the app’s `index.html` for unmatched paths.

## Implementation

- `frontend/src/` contains the React and TypeScript Community and My Library UI, styled with Tailwind CSS and Lucide icons.
- `frontend/textbook-demo/` contains the standalone HTML and JavaScript reader, bundled as a second Vite page.
- `frontend/.env.example` shows how to configure the textbook creation and detail URLs.

The catalog uses mock metadata. Likes, bookmarks, and publication status are stored per browser with `localStorage`. The creation link is an integration point for a future generator.
