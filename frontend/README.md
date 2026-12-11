# LearnSpace

LearnSpace is a desktop-first platform prototype built with React, TypeScript, Tailwind CSS, Vite, and Lucide.

## Run locally

```powershell
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` to type-check and produce the static site in `dist`.

## Demo flow

Open **The Life of a Linear Program** from My Library → Created or Published, or search for it in Community. Its card launches the interactive reader. The reader includes four modules and a **Community** link to return to the catalog. The reader is built as a second Vite page from `textbook-demo/index.html` and included in the same production build as Community.

1. In Community, search by textbook title, subject, or author. Try a subject filter and bookmark a textbook.
2. In My Library, select Saved to see the bookmark. Remove it to see the empty state.
3. In Created, publish Chance & Choice. It joins Published and appears in Community. Unpublish it to reverse the change.

Likes, bookmarks, and publication changes are remembered in the browser through localStorage. The mock catalog is in `src/data.ts`.

## Teammate routes

Copy `.env.example` to `.env.local` and set the two URLs before starting or building:

- `VITE_CREATE_TEXTBOOK_URL` is the generation page URL.
- `VITE_TEXTBOOK_DETAIL_URL` is a detail URL template. The app replaces `:id` with the textbook ID.

Both accept absolute URLs or same-origin paths. By default, the linear programming demo opens the bundled interactive reader. The other textbooks and Create Textbook open lightweight handoff screens. Setting a custom detail URL overrides the bundled reader link as well. For a static deployment with these default paths, configure your host to serve `index.html` for unknown paths.
