# CreativeOS Cloud

A personal creative studio for turning a short brief into an editable three-scene project, a poster, a score, a single-page site or a game. The Next.js edition also encodes caption movies. Creation uses deterministic templates. There is no inference API or paid model.

![Studio dashboard from the production build](docs/dashboard.jpg)

## Start a project

1. Choose a studio. Try `Launch "Drift" in blue for 12 seconds with three shots of the tide`. Quoted text names the project. A six-digit hex color or purple, orange, green, gold or blue sets the accent.
2. Create the project. Edit the three captions, duration (3–30 seconds), color and tempo (60–180 BPM). Save changes to persist. The status line identifies the active storage backend. Browser and session fallbacks do not automatically merge with Neon.
3. Export the current draft. JSON contains the project. SVG animates for Motion. PNG is a poster. WAV is the score. HTML is an animated page or a timed game. MP4 in Next.js creates a 640×360, 6 fps caption film. GLB is the original VELOCITY model, independent of the preview finish.
4. The export center queues one job at a time in this tab. Open downloads before closing the tab. Project history tracks creation, edits and removal. Usage shows the latest 50 exports in the tab, without provider billing data.

## Portfolio

- [AUREUS](public/aureus.mp4) · 15-second perfume spot using a Cycles bottle render, light and type animation, and original synthesized music.
- [NEXUS](public/nexus.mp4) · 30-second product explainer with animated product UI and a second score. Its AI interface is part of the film.
- [VELOCITY](app/velocity/page.jsx) · Open `/velocity` for the [speaker](public/velocity.glb). Drag, zoom, pause and switch finishes. WebGL is required for rotation.

![Frames from AUREUS and NEXUS](docs/films.jpg)
![VELOCITY in Chromium](docs/velocity.jpg)

## Cloud setup

Use a hosted Linux x64 workspace with Node 24, npm, FFmpeg, ffprobe, a Chromium executable and standard sans-serif fonts. Product rendering uses Blender 4.3 with Cycles CPU and optional Liberation Serif. No Windows setup is needed. Use the lockfile. Review [dependencies](docs/integration-audit.md) before updating.

```sh
npm ci --ignore-scripts
npm audit
npm test
npm run build
npm start
```

For automated browser testing, stop the foreground server first or use another cloud terminal. The suite starts its own production instance on port 3100 with database access disabled. Set CHROME_BIN to the actual cloud browser executable. Keep generated files in media/ unless reviewing a portfolio replacement.

```sh
export CHROME_BIN=/usr/bin/google-chrome
npm run e2e
npm run studio -- 'Campaign for "Nova" in gold for 9 seconds'
npm run products
npm run render -- Aureus
npm run render -- Nexus
npm run verify
```

The studio command creates a campaign kit in media/kit. Products overwrites the two WebPs and GLB. Film commands regenerate the public MP4s using Remotion, then FFmpeg. Verify decodes both films, checks frame counts, audio and durations, and reads the model and covers. See [agent workflows](AGENTS.md).

## Persistence and deployment

Apply [the schema](db/schema.sql) in a dedicated Neon database. Set DATABASE_URL as a sensitive server-only Production variable on Vercel. Never use a NEXT_PUBLIC prefix. Import this repository on a free eligible personal account, choose Next.js, root directory, Node 24, install with npm ci --ignore-scripts and use npm run build. Keep the Node runtime on Linux x64. Redeploy after variable changes. Do not expose preview branches to production secrets.

The Next.js edition issues a random HttpOnly cookie. Only its digest keys the record. Losing the cookie loses access. This is private per browser, with no account recovery. The private fallback uses its host's authenticated identity and a separate record. Both limit edits to 30 projects, 60 history entries and a bounded JSON document. Revision conflicts require reloading. Test a save and reload in a fresh browser, confirm the Neon indicator, then check a separate clean session cannot read the first session on Next.js. Avoid sensitive briefs. Anonymous storage has no scheduled purge.

On Vercel, MP4 fails closed without the Neon quota table. A confirmed request reserves one of ten shared attempts per UTC day, including failed and busy attempts. One encoder runs per process with a 30-second session cooldown. These controls do not meter bandwidth, Neon writes or other hosting usage. Stay on capped free plans and keep public deployment restricted if abuse is a concern.

[Manual cloud jobs](.github/workflows/studio.yml) require main, a public repository and confirmation of available free usage. Choose Verify, Posters, Products, Aureus or Nexus. Each job tests and builds, runs one allowlisted task, verifies assets and keeps artifacts one day. There is no public dispatch endpoint. Never enable paid overages. See [verification and limits](docs/status.md).
