# MINDO

An interactive Vietnamese academic reading workspace built with React, TypeScript, Vite and Tailwind CSS.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:5173. `npm run build` checks TypeScript and creates the production bundle in `dist/`.

## Deploy on Vercel

Import this GitHub repository into Vercel. The included `vercel.json` configures the Vite framework, `npm ci`, `npm run build`, and `dist` as the output directory. No environment variables are required for the built-in demo and offline guidance. Vercel will create deployments for new commits pushed to the connected branch.

Do not set `VITE_OPENAI_API_KEY` to a private key in Vercel: Vite embeds `VITE_` variables in browser code, where visitors can inspect them. Use a server-side API proxy before enabling a private provider key in a public deployment.

## AI configuration

Copy `.env.example` to `.env.local`, fill in the optional key, and restart Vite. Or enter an OpenAI-compatible endpoint, model and key in **Cài đặt**. Keys entered in settings remain in memory for the session; endpoint and model preferences are saved locally. With no key, an unsuccessful request, or a 15-second timeout, built-in Vietnamese learning guidance takes over. The UI identifies offline mode. Live AI receives only the selected text (up to 2,000 characters) and its adjacent paragraph (up to 4,000 characters).

This is a frontend prototype: Vite environment variables are exposed to the browser. For a deployed multi-user product, proxy provider requests through a server and keep API credentials there. A real provider was not called during verification; API success and network failure were tested with intercepted responses.

## Included flows

- Dashboard, three-pane reader, editable document structure, Context AI, active practice and My Learning.
- Four original Vietnamese demo sections on electromagnetism, KaTeX formulas, term definitions and three explanatory quizzes.
- Selection toolbar with six AI actions, persistent highlights, margin notes and saved explanations.
- Scope-based flashcards and formula-symbol review, self ratings, quiz feedback, source paragraph highlighting and open reasoning feedback.
- Section renaming, objective editing, reordering, completion and merging.
- Local progress, review queue, formulas, notes, Markdown note export, responsive layouts and eye-care dark mode.

## PDF handling and storage

PDF.js uses a locally bundled worker, with no CDN dependency. Uploaded PDFs are parsed into a section per page; users can rename, reorder and merge these sections. Original PDF bytes are stored in IndexedDB, while parsed text, progress and learning records are in localStorage. Original pages remain available after reload and preserve their source mapping after section reordering/merging. Image-only scans can be viewed but require external OCR for text selection. Uploaded PDFs do not have authored quizzes or term decks; open reasoning and contextual questions work immediately. Offline answers for unfamiliar topics are contextual reading guidance, not fabricated subject-specific explanations.

The sample is demonstration content, not a reproduction of an external textbook PDF. Browser storage is specific to this device and origin; clearing site data removes the workspace.

## Verification

With Vite running and Microsoft Edge installed:

```sh
node tests/smoke.mjs
node tests/resilience.mjs
```

Checks cover study flows, persistence, dark mode, section editing/reordering/merging, six-action selection toolbar, highlighting, source jumps, actual PDF extraction/rendering and IndexedDB reload, mobile overflow, API payload/fallback behavior, and session-only settings keys. Screenshots are written to `artifacts/`.
