# CreativeOS compatibility audit

Checked 19 December 2026. GitHub metadata and plugin manifests identify candidates. A repository license does not automatically cover separate runtimes, hosted services, models or assets. No optional skill, third-party MCP server or plugin was enabled. This is a compatibility review, not a line-by-line audit of every transitive package.

## Production components

The root manifest pins versions and package-lock.json records transitive versions and integrity data. npm lifecycle scripts are disabled. Inspect direct publisher, repository, license and scripts with npm view before adding packages. Run npm run studio to generate the lockfile review inventory and npm audit after changes. The latest audit reported zero known vulnerabilities. Executable paths use fixed arguments without a command shell. FFmpeg is a system tool for portfolio builds and the Linux Remotion compositor binary for draft MP4. Review the specific FFmpeg build's codec licenses before redistribution.

| Component | Terms or origin | Verification |
|---|---|---|
| Next.js, React, Tailwind, Three.js, Fiber and Drei | MIT | Production build, browser tests and actual GLB |
| Lucide | ISC with upstream icon notices | Dashboard |
| GSAP | [Standard license](https://gsap.com/standard-license/) | Section transitions in the dashboard |
| Remotion and compositor | [Custom terms](https://www.remotion.dev/license), personal project | Rendered both films. Recheck organization eligibility before wider use. |
| Sharp | Apache-2.0, dependencies have separate terms | SVG rasterization and PNG download |
| Blender | GPL application, CPU Cycles | Original renders and GLB export |
| Neon serverless | Apache-2.0 | Driver bundled, SQL tested via connector. Verify the hosted HTTP path separately. |
| Playwright and Prettier | Apache-2.0 and MIT | Test and formatting tools only |
| actions/checkout, setup-node, upload-artifact | MIT, pinned to Git commits | Manifests inspected. Hosted jobs not executed. |

## Repository decisions

| Repository | License metadata | Decision |
|---|---|---|
| [openai/codex](https://github.com/openai/codex) | Apache-2.0 | Development instructions in AGENTS.md. No CLI exposed to users. |
| [openai/plugins](https://github.com/openai/plugins) | Per plugin | Catalog reviewed below. |
| [three-gpu-pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer) | MIT | Optional GPU workload excluded. Use standard Three.js rendering. |
| [mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | GPL-3.0 | Redirect from blender-mcp. External control disabled. Fixed headless script used. |
| [gsap-skills](https://github.com/greensock/gsap-skills) | MIT | Reference only. GSAP library integrated separately. |
| [Remotion skills](https://github.com/remotion-dev/skills) | No repository-wide license identified | No skill copying. Installed licensed runtime separately. |
| [Drei](https://github.com/pmndrs/drei) | MIT | Center, useGLTF and OrbitControls in VELOCITY. |
| [open-3d-skills](https://github.com/Moh4696/open-3d-skills) | MIT | Development reference only. |
| [Scenario skills](https://github.com/scenario-labs/skills) | MIT | Remote generation disabled. |
| [Manim](https://github.com/ManimCommunity/manim) | MIT | Separate native stack deferred. SVG and Remotion cover the demos. |
| [motion-design](https://github.com/cth9191/motion-design) | No repository-wide license identified | Excluded pending rights review. |
| [stable-audio-tools](https://github.com/Stability-AI/stable-audio-tools) | MIT code | Model weights and GPU inference excluded. Original synthesized audio instead. |

## Plugin discovery

The [OpenAI catalog](https://github.com/openai/plugins/tree/main/plugins) contains [Game Studio](https://github.com/openai/plugins/tree/main/plugins/game-studio) and [Remotion](https://github.com/openai/plugins/tree/main/plugins/remotion) with MIT manifests, [Creative Production](https://github.com/openai/plugins/tree/main/plugins/creative-production) with proprietary terms and [Chatcut](https://github.com/openai/plugins/tree/main/plugins/chatcut) with GPL-3.0 metadata and desktop dependencies. [Higgsfield](https://github.com/openai/plugins/tree/main/plugins/higgsfield), [Adobe](https://github.com/openai/plugins/tree/main/plugins/adobe) and [Canva](https://github.com/openai/plugins/tree/main/plugins/canva) require separate provider and account checks. No subscriptions, OAuth connections or remote inference were activated.

Other author repositories located include [Motion Design Skill](https://github.com/LottieFiles/motion-design-skill) (MIT), [Motion Library Skill](https://github.com/ronkenx9/motion-library-skill) (MIT) and [Video Shotcraft](https://github.com/Vincentwei1021/video-shotcraft) (Apache-2.0). Their presence does not establish formal vendor endorsement. These candidates were not installed or smoke-tested.
