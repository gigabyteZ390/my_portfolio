# Continuous integration

Every pull request and every push to `main` runs the **CI** workflow
([`.github/workflows/ci.yml`](../.github/workflows/ci.yml)) on GitHub Actions.
There is no deployment job.

## What runs

One job, on `ubuntu-latest`, stops at the first failing step:

| Step                    | Command                                                                           |
| ----------------------- | --------------------------------------------------------------------------------- |
| Set up pnpm and Node.js | pnpm from `packageManager`, Node from `.node-version`, with the pnpm store cached |
| Install                 | `pnpm install --frozen-lockfile`                                                  |
| Lint                    | `pnpm lint`                                                                       |
| Format                  | `pnpm format:check` (Prettier, no write)                                          |
| Typecheck               | `pnpm typecheck`                                                                  |
| Unit tests              | `pnpm test`                                                                       |
| Build                   | `pnpm build`                                                                      |
| Browser                 | `pnpm exec playwright install --with-deps chromium`                               |
| End-to-end tests        | `pnpm test:e2e --reporter=list,html` (Playwright and axe audit)                   |

When the end-to-end tests fail, the Playwright HTML report is uploaded as the
`playwright-report` artifact of the run (kept 14 days). Download it from the
run page and open `index.html`.

The workflow only has `contents: read` permission. A new push to a pull
request cancels the run still in progress for that pull request; runs on
`main` are never cancelled.

## Reproduce locally

Use the Node version from `.node-version` and the pnpm version from
`packageManager` (Node.js 26 no longer ships Corepack: see the README
[Prerequisites](../README.md#prerequisites)), then run the same commands in
the same order:

```sh
pnpm install --frozen-lockfile
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium   # once; add --with-deps on a fresh Linux machine
pnpm test:e2e
```

If your shell exports `NODE_ENV=development`, unset it for these commands
(`env -u NODE_ENV pnpm build`): otherwise the build bundles the development
version of React, which CI does not do.

To get the same HTML report as CI, run `pnpm test:e2e --reporter=list,html`,
then `pnpm exec playwright show-report`.
