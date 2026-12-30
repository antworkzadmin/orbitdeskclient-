# orbitDesk client

The orbitDesk page: start a meeting recording, then read its transcript, summary and action items.

Built with React, Vite and Tailwind CSS.

## Start it

You need Node 22 or newer, and the orbitDesk server running on port 4000.

```sh
npm install
npm run dev
```

Open http://localhost:3000

Calls to `/api` go to `http://127.0.0.1:4000`. To use another port, change it in `vite.config.ts`.
This folder needs no keys and no `.env` file.

## Commands

- `npm run dev`: start the page
- `npm run typecheck`: check the types
- `npm run build`: check the types and build the page into `dist`
