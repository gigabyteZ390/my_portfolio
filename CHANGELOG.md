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
