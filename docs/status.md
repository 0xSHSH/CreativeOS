# Verification report · 19 December 2026

| Area | Evidence |
|---|---|
| Production | Next.js webpack build completed on Linux with Node 24.24.0. Home and /velocity are static routes. Workspace and export are Node handlers. |
| Unit | 8/8 passed. Brief parsing, bounds, invalid input, JSON round trip, escaping, workspace integrity and WAV. |
| Browser and HTTP | 4/4 passed against next start. Create, edit, reload, delete and six checked downloads. Mobile game scored a hit. GLB loaded, rotation paused and color changed the canvas. Invalid requests rejected. |
| Media | Full FFmpeg decode passed for both 1280×720 H.264 films with AAC. AUREUS has 360 frames over 15s and NEXUS has 720 frames over 30s. Both run at 24 fps. The GLB has 35 meshes. The custom 3s draft was measured by ffprobe. |
| Kit | Generated two SVGs, PNG, WAV, HTML landing page and game, JSON project, dependency inventory and timed storyboard. |
| Database | Separate Neon free project. Applied schema, inserted, read, updated and rejected stale revision. Tested the quota ceiling. Removed probe rows. These SQL tests used the Neon connector. |
| Hosting | Private cloud fallback published. Server-only database secret set. Packaged Worker returned both page shells and rejected missing identity. Hosted signed-in CRUD and downloads require separate verification. |
| Vercel | Project creation and first deployment both returned HTTP 403. No Vercel production URL verified. |
| GitHub Actions | Workflow committed. No paid runner or artifact storage used. No hosted workflow run claimed. |

The Chromium tests exercised the Next.js build with browser fallback storage. The cloud test harness supplied its own Chromium executable and a loopback-only interface shim because the sandbox blocked interface enumeration. These helpers were not shipped. The private hosted edition uses the same React editor, a Worker with authenticated identity for Neon, client-side draft downloads, and pre-rendered MP4s. Custom MP4 needs the Next.js encoder. The two editions have separate workspace identities. No model provider, remote MCP or paid plugin was tested.

See the [dashboard](dashboard.jpg), [VELOCITY](velocity.jpg) and [film contact sheet](films.jpg). Production acceptance still requires checking the hosted Neon indicator, saving a uniquely named project, reloading it and comparing the downloaded JSON. On Vercel also check one bounded MP4 and the production function logs. Never paste connection strings in issues.
