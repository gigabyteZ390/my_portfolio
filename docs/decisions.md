# Decision log

Short decisions and traps that are not big enough for an ADR, newest first.
Architecture choices go in [adr/](adr/README.md) instead. Add an entry here in
the same pull request as the change it explains: date, what was decided or
found, why, and where it applies.

## 2026-12-15

- **`main` is protected.** A pull request and the CI check ("Lint, typecheck,
  test, build and e2e") are required, linear history, no force-push, no
  deletion, and the rules apply to admins too. No approving review is
  required: the owner merges their own pull requests, and GitHub does not let
  authors approve their own.
- **Screenshots of pull requests live on the `pr-assets` branch**, never in a
  code branch (they would reach `main` as orphan files). They are embedded in
  the pull request description through their raw URL. The command line cannot
  attach an image to a pull request, hence the branch. It can be emptied at any
  time.
- **Name shown on the site: "Raphaël"**, without the last name. The Code of
  Conduct contact is the address the owner gave for that use
  (`CODE_OF_CONDUCT.md`).
- **A pull request may exceed about 400 lines** when the owner agrees
  beforehand, for prose that cannot be split usefully (precedent: the
  `a11y-portfolio` skill).
- **Merges are squash merges** only: the pull request title becomes the commit
  on `main`, so it follows Conventional Commits ([CONTRIBUTING.md](../CONTRIBUTING.md#merging)).
- **An accepted ADR is never rewritten**: a new ADR supersedes it
  ([adr/README.md](adr/README.md)).
- **TypeScript is pinned to 6.0.3**: typescript-eslint 8 supports TypeScript
  < 6.1 only.
- **Trap: `NODE_ENV=development` in the shell** makes `pnpm build` bundle the
  development build of React (about 430 kB instead of 220 kB). Run the checks
  with `env -u NODE_ENV`.
- **Trap: Node.js 26 no longer ships Corepack**: `corepack enable` fails on a
  fresh machine. The README documents `npm install --global corepack@latest`
  then `corepack enable pnpm`, or `npm install --global pnpm@12.29.0`.
- **CI actions are pinned by commit SHA**, with the version in a comment. The
  Playwright HTML report is enabled from the workflow
  (`pnpm test:e2e --reporter=list,html`), not in `playwright.config.ts`,
  because `process` is not typed there (no `@types/node`).
- **Trap: `playwright install --with-deps`** depends on the runner's apt
  mirror: one run took 12 minutes instead of about one.
- **`.claude/settings.json`: the `.env.example` exception is a negated deny
  rule** (`Read(.env*)` then `Read(!.env.example)`, same for Edit). An allow
  rule cannot carve an exception out of a deny, and character classes such as
  `.env.[!e]*` do not work as a negation (checked on Claude Code 2.1.347).
  Trap: Read/Edit rules do not stop a `cat .env` through Bash.

## 2026-12-10

- **Stack**: see [ADR 0001](adr/0001-tech-stack.md). In short: Vite, React and
  strict TypeScript as a static site; later React Three Fiber, drei and Zustand;
  a typed FR/EN dictionary instead of i18next; ESLint, Prettier, Vitest,
  Playwright with axe; GitHub Actions.
- **The repository is public and entirely in English**: code, comments,
  commits, pull requests, issues, README and docs.
- **No AI attribution lines** (`Co-Authored-By`, "Generated with Claude
  Code") in commits or pull requests: AI usage is declared in the README
  instead. Enforced by `attribution` in `.claude/settings.json`.
- **Licences: MIT for the code**, all rights reserved for the content
  (`CONTENT_LICENSE.md`).
- **GitHub issues are the public record of the work.** When the work is
  planned in Ikarugo, each ticket gets its issue
  ([CONTRIBUTING.md](../CONTRIBUTING.md#ikarugo-tickets-and-github-issues)).
