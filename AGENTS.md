# CreativeOS production rules

Use a cloud workspace only. Zero additional spend. Never execute unreviewed third-party scripts or expose credentials. Check licenses, package metadata, install scripts and lockfile changes before updates. Keep runtime AI off until an authorized model and budget exist. Never claim success without measuring the result. Render jobs must be allowlisted, bounded and manually approved after quota checks.

## Development roles and executable handoffs

These are Codex development roles. Select the rows needed for the brief. The project and render commands execute deterministic production steps. No prompt is sent to an external model. A future runtime agent must enforce the same validation, owner isolation, job limits and explicit cost authorization.

| Role | Decision and action | Acceptance |
|---|---|---|
| Creative Director | Choose a medium, title, accent and objective. Run npm run studio -- 'Introduce "Nova" in gold for 9 seconds'. | Review media/kit/project.json against the brief. |
| Research Agent | Inspect media/kit/review.json, package metadata and npm audit. Trace rights to the source in docs/integration-audit.md. | Block unknown terms or costs. |
| Script and Storyboard Agent | Review media/kit/storyboard.json or edit the three captions in the dashboard. | Three contiguous beats read within the duration. |
| Video Production Agent | For luxury ads use npm run render -- Aureus. For software explainers use npm run render -- Nexus. Edit films/index.jsx for new scenes. | Confirm type, pacing, aspect ratio and score. |
| Motion Graphics Agent | Use the Motion studio or media/kit/motion.svg. For interactive transitions edit the scoped GSAP effect in app/page.jsx. | Inspect the loop and check reduced-motion handling. |
| 3D Production Agent | Use npm run products for a CPU rebuild and /velocity for material checks. | Review framing, grille, finish and valid GLB meshes. |
| Graphic Design Agent | Use media/kit/poster.svg and poster.png or Design studio. | Check contrast, clipping and escaped captions. |
| Audio Production Agent | Use Audio studio for BPM and duration. Review media/kit/score.wav or adjust lib/sound.mjs. | Check fades, duration and mono PCM output. |
| Game Development Agent | Generate media/kit/game.html and run npm run e2e. | Verify hit counter, timer and replay. |
| Website Development Agent | Generate media/kit/index.html, then npm run build for the dashboard. | Check narrow screens, accessible labels and usable controls. |
| Rendering Agent | Check free quotas. Select one manual production workflow job. Use npm run verify before publishing. | Bound concurrency, time, input options and artifact retention. |
| Quality Assurance Agent | Run npm test, npm run build, npm run e2e and npm run verify. | Record failures separately for the build, hosted app, GitHub runner and database. |

Preserve original media when experimenting. Keep local temp outputs under media/. Never accept a command, source URL, SQL expression, file path or executable code as a render input.
