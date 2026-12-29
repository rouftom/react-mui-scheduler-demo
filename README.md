# Demo - react-mui-scheduler

Playground for the Material UI scheduler (MUI v9 + React 19) under Vite.

Live demo: <https://react-mui-scheduler-demo.muller-roufaou.workers.dev/>

## Setup

Requires Node.js `^20.19.0 || >=22.12.0`.

```bash
npm install
npm run dev        # http://localhost:3000/
npm run build      # production build into dist/
npm run preview    # preview the production build
```

## Deployment

The demo runs as a Cloudflare Worker that serves `dist/` as static assets
(`wrangler.jsonc`). Pushes to `main` deploy it through the Cloudflare Git
integration:

```bash
npm run build
npx wrangler deploy
```

The page opens in English and lets you change the locale (`ar`, `de`, `en`,
`es`, `fr`, `ja`, `ko`, `zh`), the mode (day / week / month / timeline), the
first day of the week, the transition, `legacyStyle` and the toolbar options.
It also includes task creation, edition, duplication and deletion through the
scheduler event editor.
Today's date is highlighted in the week and day headers and a red line marks the
current time in its column, as in Google Calendar.
The demo events are defined in `src/App.jsx`.

## Dependencies

The demo consumes the published `react-mui-scheduler` package (see
`package.json`), so updating the library only requires bumping its version.
