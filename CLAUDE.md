# CLAUDE.md

## Project

A 3D portfolio for recruiters, on a vinyl theme. Side A, the studio: a white
acoustic room with a turntable and a record crate, one record per project,
experience or education. Side B, behind a door: a warmer listening room with
the music the developer likes.

Today the repository is the foundation only: a static waiting page in French
and English, with no 3D scene and no content.

**Start here:**

- [docs/vision.md](docs/vision.md): the full concept (rooms, a visit, camera,
  sound, projection, content), what is decided and what is still open. Read it
  before any visible work.
- [docs/roadmap.md](docs/roadmap.md): the missions, their order and status.
- [docs/decisions.md](docs/decisions.md): small decisions and known traps;
  [docs/adr/](docs/adr/README.md) for architecture choices.

Nothing is final: the owner often changes their mind. Keep code easy to change
or remove, and build nothing ahead of what is asked.

## Commands

pnpm 12.29.0 (`packageManager`) and Node.js 26.15.0 (`.node-version`).

| Command             | Runs                                                 |
| ------------------- | ---------------------------------------------------- |
| `pnpm dev`          | `vite`                                               |
| `pnpm build`        | `vite build`                                         |
| `pnpm preview`      | `vite preview`                                       |
| `pnpm lint`         | `eslint .`                                           |
| `pnpm format`       | `prettier --write .`                                 |
| `pnpm format:check` | `prettier --check .` (run by CI)                     |
| `pnpm typecheck`    | `tsc --noEmit`                                       |
| `pnpm test`         | `vitest run`                                         |
| `pnpm test:e2e`     | `playwright test` (builds and previews on port 4173) |

Run `pnpm exec playwright install chromium` once before `pnpm test:e2e`. If
the shell exports `NODE_ENV=development`, run the checks with `env -u NODE_ENV`.

## Layout

```text
.
├── .claude/
│   ├── settings.json
│   └── skills/a11y-portfolio/
│       ├── SKILL.md
│       ├── references/        criteria.md, deliverables.md, scene.md
│       └── scripts/contrast.py
├── .github/
│   ├── ISSUE_TEMPLATE/        bug.yml, config.yml, feature.yml, task.yml
│   ├── pull_request_template.md
│   └── workflows/ci.yml
├── docs/
│   ├── adr/                   README.md (index), 0001-tech-stack.md
│   ├── ci.md
│   ├── decisions.md
│   ├── i18n.md
│   ├── roadmap.md
│   └── vision.md
├── e2e/waiting-page.spec.ts   Playwright + axe audit
├── src/
│   ├── i18n/                  dictionary.ts, en.ts, fr.ts, index.ts, i18n.test.ts
│   ├── App.tsx
│   └── main.tsx
├── .gitignore  .node-version  .prettierignore
├── CHANGELOG.md  CLAUDE.md  CODE_OF_CONDUCT.md  CONTENT_LICENSE.md
├── CONTRIBUTING.md  CREDITS.md  LICENSE  README.md
├── eslint.config.js  index.html  package.json  pnpm-lock.yaml
└── playwright.config.ts  tsconfig.json  vite.config.ts
```

## Conventions

- **Strict TypeScript.** TypeScript is pinned to 6.0.3: typescript-eslint 8
  supports TypeScript < 6.1 only.
- **No hard-coded UI text.** Every displayed string comes from the typed FR/EN
  dictionary in `src/i18n/` (a missing key fails `pnpm typecheck`), or from a
  record's `fr.md`/`en.md`. See [docs/i18n.md](docs/i18n.md).
- **Content is separate from the scene.** Each record is a content folder
  (metadata, `fr.md`, `en.md`); the 3D code holds no content text and no
  special case for a given record. Nothing about the owner is invented.
- **Accessibility: WCAG 2.2 AA.** Use the `a11y-portfolio` skill
  (`.claude/skills/a11y-portfolio/`) for any work on the scene or the
  interface.
- **Conventional Commits** (`feat:`, `fix:`, `docs:`, `test:`, `ci:`,
  `refactor:`, `chore:`), and pull request titles too (squash merge).
- **Same pull request**: the `CHANGELOG.md` entry, `CREDITS.md` for any
  external asset, `docs/` (and an ADR in `docs/adr/` for an architecture
  choice), and the README "AI usage" section when the contribution is notable.
- Run `pnpm format` before committing. Never skip a test or add a lint
  exception to get CI green.

## Working rules

- **Scope.** Do what the task asks, and only that. An idea or a problem outside
  it becomes a GitHub issue, not extra code.
- **Visible choices are proposed, not taken.** A colour, material, movement,
  duration, framing or displayed text that the task does not specify: ask the
  owner. Exception: the description of the scene for screen readers is written
  and kept up to date without asking.
- **One topic per pull request**, about 400 changed lines at most (lockfile
  and assets excluded); beyond that, ask whether to split. Justify every new
  dependency in the pull request description.
- **Every task has a GitHub issue**; its branch is named as in
  [CONTRIBUTING.md](CONTRIBUTING.md#branches) and its pull request contains
  `Closes #N`. `main` is protected: never push to it, and never merge a pull
  request: the owner merges.
- **No screenshots: the owner checks visible changes in the running app.**
  The pull request description says how to run it and lists every state the
  change touches, with how to reach each one
  ([CONTRIBUTING.md](CONTRIBUTING.md#visual-check)). Ask the owner to check
  them before they merge. Variants to choose from are made switchable in the
  running app (a temporary URL parameter, removed before the pull request), and
  the owner checks them there before the pull request is opened.
- **Assets** (models, textures, sounds, fonts) only under a free, verifiable
  licence (CC0 preferred), listed in `CREDITS.md` in the same pull request.
- **No tracker, analytics, cookie or third-party script** without the owner's
  agreement.
- **Keep the memory up to date** in the same pull request: a small decision or
  a trap goes in [docs/decisions.md](docs/decisions.md), an architecture
  choice in a new ADR, a change of plan in [docs/roadmap.md](docs/roadmap.md),
  a change of concept in [docs/vision.md](docs/vision.md).

## More

- [docs/](docs/): [vision](docs/vision.md), [roadmap](docs/roadmap.md),
  [decisions](docs/decisions.md), [i18n](docs/i18n.md), [CI](docs/ci.md),
  [ADR index](docs/adr/README.md).
- [CONTRIBUTING.md](CONTRIBUTING.md): flow, branches, commits, pull requests,
  merging.
