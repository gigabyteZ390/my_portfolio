# my_portfolio

[![CI](https://github.com/gigabyteZ390/my_portfolio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/gigabyteZ390/my_portfolio/actions/workflows/ci.yml)

A 3D portfolio built around vinyl records. **Work in progress**: for now the
site is a waiting page in French and English, with no 3D scene and no content
yet.

It is a static site built with Vite, React and strict TypeScript. The reasons
for this stack are in [ADR 0001](docs/adr/0001-tech-stack.md).

## Prerequisites

- **Git**.
- **Node.js 26.15.0**, the version in [`.node-version`](.node-version). Version
  managers such as [fnm](https://github.com/Schniz/fnm) read that file; with
  [nvm](https://github.com/nvm-sh/nvm), run `nvm install 26.15.0`.
- **pnpm 12.29.0**, the version in the `packageManager` field of
  [`package.json`](package.json). Node.js 26 no longer ships Corepack, so
  install it with npm, then let it provide the pinned pnpm:

  ```sh
  npm install --global corepack@latest
  corepack enable pnpm
  ```

  Or install pnpm directly: `npm install --global pnpm@12.29.0` (other ways
  in the [pnpm installation guide](https://pnpm.io/installation)).

## Install

```sh
git clone https://github.com/gigabyteZ390/my_portfolio.git
cd my_portfolio
node --version   # v26.15.0
pnpm --version   # 12.29.0
pnpm install
```

With Corepack, the first `pnpm` command in the repository downloads pnpm
12.29.0; in an interactive terminal Corepack may ask you to confirm.

## Run

| Command        | What it does                                                                                                  |
| -------------- | ------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`     | Starts the development server on <http://localhost:5173>, or the next free port (the terminal shows the URL). |
| `pnpm build`   | Builds the static site into `dist/`.                                                                          |
| `pnpm preview` | Serves the built `dist/` on <http://localhost:4173> (build it first).                                         |

## Check

```sh
pnpm lint        # ESLint
pnpm typecheck   # TypeScript, no emit
pnpm test        # Vitest unit tests
pnpm build
pnpm exec playwright install chromium   # once, downloads the test browser
pnpm test:e2e    # Playwright end-to-end tests with an axe accessibility audit
```

- On a Linux machine that has never run Playwright, use
  `pnpm exec playwright install --with-deps chromium` instead: it also
  installs the system libraries Chromium needs (it asks for `sudo`).
- `pnpm test:e2e` builds the site and serves it on port 4173 by itself; that
  port must be free.
- `pnpm format` formats every file with Prettier; `pnpm format:check` only
  checks them, as CI does.
- If your shell exports `NODE_ENV=development`, unset it for these commands
  (`env -u NODE_ENV pnpm build`): otherwise the build bundles the development
  version of React.

CI runs the same commands on every pull request; see [docs/ci.md](docs/ci.md).

## Documentation

- [docs/i18n.md](docs/i18n.md): interface languages and the typed FR/EN
  dictionary.
- [docs/ci.md](docs/ci.md): the CI workflow and how to reproduce it locally.
- [docs/adr/README.md](docs/adr/README.md): architecture decision records and
  their index.
- [CHANGELOG.md](CHANGELOG.md): notable changes.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or a pull
request, and follow the [code of conduct](CODE_OF_CONDUCT.md). External assets
(models, textures, sounds, fonts) are listed in [CREDITS.md](CREDITS.md).

## AI usage

The maintainer uses AI coding agents on this project. Every change they make
goes through a pull request that the maintainer reviews and merges.

| Tool                                                    | Used for                                                                                                                                                                                                                                                                                                            | Not used for                                                                                                                                                                                    |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Claude Code](https://code.claude.com/docs/en/overview) | Repository foundations: scaffolding the app (Vite, React, TypeScript, typed dictionary, tests), the CI workflow, the documentation (`docs/`, README, `CLAUDE.md`, CHANGELOG), ADR 0001, the legal files, the contribution guide with the issue and pull request templates, and adapting the `a11y-portfolio` skill. | Facts about the developer: projects, dates, figures, skills or quotes. Portfolio content comes from the developer only; until it exists, the site uses placeholder data clearly marked as such. |

## Licence

- **Code**: [MIT License](LICENSE).
- **Content** (texts, career path, record sleeves, personal visuals and audio):
  all rights reserved, see [CONTENT_LICENSE.md](CONTENT_LICENSE.md).
- **Third-party assets** keep their own licence, listed in
  [CREDITS.md](CREDITS.md).
