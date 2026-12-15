# Roadmap

The work is split into short missions. Each one ends with something visible
and checkable before the next starts, and risky choices (scene, animation,
sound) are tried early. The order is revisited after each mission: see
[vision.md](vision.md) for what the site should become.

| #   | Mission                       | Status  | What exists at the end                                                                                                                                                                                                |
| --- | ----------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Repository foundations        | Done    | Static waiting page (FR/EN), CI, mandatory files, `CLAUDE.md`, `.claude/` settings and `a11y-portfolio` skill, [ADR 0001](adr/0001-tech-stack.md).                                                                    |
| 2   | Scene skeleton                | Ongoing | White room, table, turntable and crate in simple shapes, three placeholder records, the arrival camera shot. The animation library is chosen (ADR). R3F, drei, Zustand and the R3F ESLint plugin come in here.        |
| 3   | Deployment                    | Planned | Docker image (nginx, static files) published to GHCR, pulled by Watchtower on the NAS, a generated `version.json` and a CI job that checks the online version. Operations docs.                                       |
| 4   | Content format                | Planned | One folder per record (metadata, `fr.md`, `en.md`, sound), validated at build time, with its own ADR (loading Markdown with Vite). Language switch. The crate is filled from the content. `add-record` skill.         |
| 5   | Record interaction            | Planned | Hover pulls a record out, click shows the sleeve (front and back), then puts it back. Same flow with the keyboard; reduced-motion version. `scene-check` skill (run the site, screenshot each state).                 |
| 6   | Turntable                     | Planned | Put the record on, the tone arm drops, the record spins, the sound starts. Mute control always reachable. Sound handling chosen (ADR).                                                                                |
| 7   | Projection                    | Planned | The projector lights up, the camera moves to the wall. Static and interactive HTML layouts, then back.                                                                                                                |
| 8   | Accessibility and performance | Planned | Lighthouse and axe in CI with minimum thresholds, compressed models (gltf-transform), audit report, screen reader test, accessibility statement. (Accessibility is required from mission 2; this mission adds proof.) |
| 9   | Real content                  | Planned | The owner's texts replace placeholders; covers get their shared identity.                                                                                                                                             |
| 10  | Side B                        | Planned | The door, the 180° turn, the listening room and the owner's music.                                                                                                                                                    |

## Prerequisites outside the repository

- **Mission 3** needs the domain bought and the NAS ready. If they are not,
  swap missions 3 and 4.
- The owner installs the app on the NAS; the repository provides the
  compose file and the documentation.

## How a mission runs

- Each mission is split into small steps, one topic and one pull request each
  (about 400 changed lines at most), each linked to a GitHub issue. Steps run in
  parallel only when they touch different files.
- A mission is planned with the owner before any code: goal, scope, definition
  of done, and how each result is checked (tests, the owner checking it in the
  running app).
- Leftovers become GitHub issues, not extra code.
