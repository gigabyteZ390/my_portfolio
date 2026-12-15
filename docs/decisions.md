# Decision log

Short decisions and traps that are not big enough for an ADR, newest first.
Architecture choices go in [adr/](adr/README.md) instead. Add an entry here in
the same pull request as the change it explains: date, what was decided or
found, why, and where it applies.

## 2026-12-15

Mission 2 (scene skeleton, epic #21):

- **Table and turntable (#25), variant chosen by the owner** among three
  (walnut table and gloss black plinth; light oak and brushed silver; pale ash,
  walnut plinth and cork mat): a **walnut table** (`#6b4a32`), a **gloss black
  plinth**, an aluminium platter, a black felt mat and a chrome tone arm, in
  plain colours (no texture). The table stands 0.8 m in front of the back wall,
  the turntable at its centre.
- **Metals are half metallic** (`metalness` 0.5): with no environment map to
  reflect, a fully metallic surface renders black. An environment map can come
  later if the look needs it.
- **The ceiling spots' shadows are lightened** (`shadow-intensity` 0.45): at
  full strength the table cast a hard shadow on the floor, against the soft
  lighting decided for the room.
- **The fixed camera now frames the table**; still provisional until the
  arrival shot (#27) sets the final framing with the crate (#26).
- **The scene description for screen readers is written without asking the
  owner** (owner's request): it is kept in step with what the scene shows,
  and only says what is there.
- **No screenshots in pull requests; the owner checks visible changes in the
  running app.** The pull request description gives the command and the
  states to check ([CONTRIBUTING.md](../CONTRIBUTING.md#visual-check));
  variants are switchable in the running app through a temporary URL
  parameter. This replaces the
  earlier rule (Playwright screenshots hosted on the `pr-assets` branch): the
  owner prefers seeing the scene live, and the branch is no longer used.
- **Studio look, chosen by the owner** among three variants (square tiles with
  diffuse light, vertical slats with ceiling spots, foam wedges with a warm
  side light): **vertical white slats** on the back and side walls, washed
  from above by **two ceiling spots** near the back wall, with a soft
  hemisphere fill. Colours in `src/scene/Studio.tsx`: walls `#f3f1ed`, slats
  `#fbfaf8`, floor `#d9d4cc`, spots `#fff6ea`. No slats on the wall behind the
  camera: the door goes there (mission 10).
- **Only the back wall's slats cast shadows**: the side slats darkened the
  back wall with large shadows that made no sense in a lit room.
- **Neutral tone mapping** (`NeutralToneMapping`) instead of R3F's default
  ACES, which turned the white walls grey.
- **Texts of the HTML layer validated by the owner**: the page heading
  (visually hidden), the room description for screen readers (it replaces
  "Site under construction" and says the room is still empty), the loading and
  loaded status, and the message shown without WebGL.
- **One `role="status"` element** carries loading, loaded and "no WebGL". It is
  visually hidden, except for the "no WebGL" message, which is shown.
- **WebGL 2 is checked before the scene chunk loads** (three.js needs it); an
  error boundary around the scene catches a later failure (chunk not loaded,
  context refused). Either way the HTML layer stays and shows the message.
- **WebGL works in headless Chromium without a flag**: Playwright's Chromium
  renders through SwiftShader (software). The end-to-end tests check that a
  WebGL 2 context exists, and simulate "no WebGL" by making
  `canvas.getContext("webgl…")` return `null`.
- **`@react-three/eslint-plugin` 0.1.2** works with ESLint 10, but its
  `recommended` config is in the legacy format: its rules are registered by
  hand in `eslint.config.js`. It depends on ESLint 8 itself (dev only, hence
  the "deprecated" warnings at install). Version 1.0, in beta, supports ESLint
  10: revisit when it is stable.
- **Trap: R3F 9.8.2 requires `react` below 19.4** (peer dependency): a React
  upgrade waits for R3F.
- **Trap: three.js 0.187 removed `PCFSoftShadowMap`**: R3F's `shadows` (soft
  by default) logs a warning, so the canvas uses `shadows="percentage"`. The
  `THREE.Clock` deprecation warning in the console comes from R3F itself.
- **The scene chunk is about 244 kB gzip** (924 kB minified), above Vite's
  500 kB warning. The warning is left visible rather than the limit raised; the
  main chunk stays small (70 kB gzip) and shows the HTML first.

Mission 1 (repository foundations):

- **`main` is protected.** A pull request and the CI check ("Lint, typecheck,
  test, build and e2e") are required, linear history, no force-push, no
  deletion, and the rules apply to admins too. No approving review is
  required: the owner merges their own pull requests, and GitHub does not let
  authors approve their own.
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
