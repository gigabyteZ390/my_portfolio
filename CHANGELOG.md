# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Static site foundation: Vite, React and strict TypeScript, with pnpm and Node
  pinned (`packageManager`, `.node-version`).
- Waiting page in French and English, with the language picked from the browser.
- Typed FR/EN interface dictionary in `src/i18n/`; a missing key fails
  `pnpm typecheck` ([guide](docs/i18n.md)).
- Quality scripts: ESLint, Prettier, `tsc` type check, Vitest unit tests and
  Playwright end-to-end tests with an axe WCAG 2.2 A/AA audit.
- GitHub Actions CI on every pull request and push to `main`: install, lint,
  typecheck, unit tests, build and end-to-end tests ([guide](docs/ci.md)).
- `pnpm format:check` script, run by CI right after the lint, so unformatted
  files fail the build.
- Legal files: MIT `LICENSE`, `CONTENT_LICENSE.md` (content all rights
  reserved), `CODE_OF_CONDUCT.md` (Contributor Covenant 2.1) and `CREDITS.md`.
- Contribution guide (`CONTRIBUTING.md`), issue forms for bugs, features and
  tasks, and a pull request template with the project rules as a checklist.
- Claude Code project settings (`.claude/settings.json`): no AI attribution
  lines, `.env*` files (except `.env.example`) unreadable and uneditable,
  read-only git and gh commands allowed.
- `a11y-portfolio` Claude skill: WCAG 2.2 AA design, audit, fix and evidence
  for the 3D scene and its HTML equivalent, with a contrast checker script.
- Architecture decision records in `docs/adr/`, starting with ADR 0001 on the
  tech stack ([index](docs/adr/README.md)).
- README with prerequisites, install, run and test instructions, the CI badge,
  an "AI usage" section and the licences; `CLAUDE.md` with the commands,
  layout and conventions for AI agents.
- Project memory for new contributors and AI sessions: the product vision
  ([docs/vision.md](docs/vision.md)), the roadmap
  ([docs/roadmap.md](docs/roadmap.md)) and a decision log
  ([docs/decisions.md](docs/decisions.md)), linked from `CLAUDE.md` with the
  working rules.
- [ADR 0002](docs/adr/0002-animation-library.md): GSAP is the animation
  library for the scene, compared with Motion, maath and react-spring.
- The 3D studio replaces the waiting page: an empty white room with acoustic
  slats and soft light, drawn with three.js, React Three Fiber and drei, loaded
  in its own chunk after the HTML. The canvas is hidden from assistive
  technologies; the HTML layer carries the page heading, a description of the
  room, the loading status and a message when WebGL is unavailable, in French
  and English.
- A walnut table at the back of the studio, with a turntable built from simple
  shapes (plinth, platter, mat, spindle, tone arm and rest); the description
  for screen readers mentions them.
