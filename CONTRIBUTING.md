# Contributing

This guide explains how a change gets into the project, from the idea to the
merge. It applies to everyone: the maintainer, outside contributors and AI
agents.

## Contribution flow

1. **One task, one issue.** Open an issue from one of the forms (bug, feature
   or task) before writing code. An idea or a problem outside the issue you are
   working on becomes a new issue, not extra code in your branch.
2. **One issue, one branch**, created from an up-to-date `main` (see
   [Branches](#branches)).
3. **Small commits** in the Conventional Commits format (see
   [Commits](#commits)).
4. **One pull request** that follows the pull request template and contains
   `Closes #N` (the issue number) in its description.
5. **CI is green.** All checks pass before anyone reviews (see
   [Checks](#checks)).
6. **Review.** For a visible change, the review starts with the maintainer
   checking it in the running app (see [Visual check](#visual-check)), then
   moves on to the code.
7. **Merge** by the maintainer only, once CI is green and the review is done
   (see [Merging](#merging)). The issue closes automatically.

## Branches

The strategy is deliberately simple (trunk-based):

- `main` is the only long-lived branch. It is protected: nobody pushes to it
  directly, every change lands through a pull request.
- Every change goes through a short-lived branch named
  `<type>/<issue-number>-<short-description>`, where the type is one of the
  commit types below:

| Prefix      | Use                                      | Example                      |
| ----------- | ---------------------------------------- | ---------------------------- |
| `feat/`     | New feature                              | `feat/12-record-crate`       |
| `fix/`      | Bug fix                                  | `fix/27-focus-outline`       |
| `docs/`     | Documentation only                       | `docs/8-contributing`        |
| `test/`     | Tests only                               | `test/31-keyboard-nav`       |
| `ci/`       | CI workflow                              | `ci/5-format-check`          |
| `refactor/` | Restructuring without a behaviour change | `refactor/40-dictionary`     |
| `chore/`    | Tooling, configuration, dependencies     | `chore/18-update-playwright` |

Branches created by Ikarugo agents are named `ikarugo/<id>-<short-description>`;
they follow the same rules otherwise.

A branch lives only as long as its pull request. Delete it after the merge.

## Commits

Commits follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):

```text
<type>(<optional scope>): <imperative description>
```

Examples:

```text
feat(scene): pull a record out of the crate on hover
fix(i18n): add the missing English label for the mute button
docs(adr): record the tech stack decision
ci: check Prettier formatting
```

Types: `feat`, `fix`, `docs`, `test`, `ci`, `refactor`, `chore`. A commit stays
small and does one thing. Write commits, pull requests and issues in English.

## Pull requests

- **One topic per pull request.** If it grows beyond about **400 changed
  lines** (lockfile and assets excluded), stop and ask whether to split it
  before going further.
- **Follow the template.** It holds the checklist of the project rules: tick
  each line, or mark it "n/a".
- **Visual check for visible changes.** No screenshots: the description says
  how to run the change and lists every state it touches, so the maintainer
  checks them in the running app (see [Visual check](#visual-check)).
- **Justify every new dependency** in the description: what it is for, and why
  the existing code or a dependency already present is not enough.
- **Document in the same pull request**: `docs/` for guides, a new ADR in
  `docs/adr/` for an architecture choice, an entry in `CHANGELOG.md` for a
  notable change, `CREDITS.md` for any external asset, and the "AI usage"
  section of the README when an AI tool contributed notably.

## Visual check

A visible change is checked by the maintainer in the running app, not on
screenshots. The pull request description gives the command (`pnpm dev`, or
`pnpm build && pnpm preview` for the production build) and the list of states
to look at. Common ways to reach a state:

| State                | How to reach it                                                                                             |
| -------------------- | ----------------------------------------------------------------------------------------------------------- |
| French or English    | The browser language, or Chrome DevTools > Sensors > Location > Locale (then reload)                        |
| Narrow portrait      | Chrome DevTools > device toolbar (Ctrl+Shift+M), for example 390 × 844                                      |
| Reduced motion       | Chrome DevTools > Rendering > "Emulate CSS media feature prefers-reduced-motion: reduce", or the OS setting |
| WebGL unavailable    | Firefox: `about:config`, set `webgl.disabled` to `true` (set it back afterwards)                            |
| Variants (temporary) | The URL parameter given in the pull request, for example `?look=b`                                          |

## Checks

Every pull request runs the CI workflow: lint, typecheck, unit tests, build
and end-to-end tests with an accessibility audit. See [`docs/ci.md`](docs/ci.md)
for what runs and how to reproduce it locally. Run the same commands before
opening the pull request, and `pnpm format` on the files you changed.

If a check fails, **fix the cause**. Never disable a test, add a `skip` or a
lint exception to get CI green. If the cause is out of the pull request's
scope, say so in the pull request and open an issue.

## Merging

Only the maintainer merges, and only when CI is green and the review is
done. GitHub enforces part of it on `main`: a pull request and the green CI
check are required, for admins too, with a linear history and no force-push.
No approving review is required, since GitHub does not let authors approve
their own pull requests.

Pull requests are merged with **squash merge**: each one becomes a single
commit on `main`, titled like the pull request followed by `(#N)`. That is why
the pull request title also follows the Conventional Commits format. Then
delete the branch.

## Ikarugo tickets and GitHub issues

GitHub issues are the public record of the work. The maintainer may plan it
with [Ikarugo](https://github.com/gabdao/ikarugo), whose agents work on
`ikarugo/…` branches; in that case every Ikarugo ticket has a matching GitHub
issue on this repository:

- the issue has the same title as the ticket, and the ticket's notes as its
  description;
- the first line of the ticket's notes links back to the issue:

  ```text
  GitHub : #N <issue url>
  ```

- the pull request for the ticket contains `Closes #N`, so merging it closes
  the issue.
