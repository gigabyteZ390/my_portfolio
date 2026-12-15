# CLAUDE.md

## Project

A 3D portfolio for recruiters, on a vinyl theme. Side A, the studio: a white
acoustic room with a turntable and a record crate, one record per project,
experience or education. Side B, behind a door: a warmer listening room with
the music the developer likes.

Today the repository is the foundation only: a static waiting page in French
and English, with no 3D scene and no content.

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
│   └── i18n.md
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
  special case for a given record. Nothing about the developer is invented.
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

## More

- [docs/](docs/): [i18n](docs/i18n.md), [CI](docs/ci.md),
  [ADR index](docs/adr/README.md).
- [CONTRIBUTING.md](CONTRIBUTING.md): flow, branches, commits, pull requests,
  merging.
