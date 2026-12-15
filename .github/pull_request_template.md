## Summary

<!-- What this pull request changes, and why. One topic per pull request. -->

Closes #

## How it was tested

<!-- Commands run, and what you checked by hand. -->

## How to check it

<!-- Required for any visible change: the command to run and every state to check, with how to reach it (see CONTRIBUTING.md, "Visual check"). No screenshots. Otherwise "n/a". -->

## Checklist

Tick each line, or write "n/a" after it. See [CONTRIBUTING.md](../CONTRIBUTING.md).

### Checks

- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` and `pnpm test:e2e` pass, and CI is green
- [ ] No test disabled, no `skip`, no lint exception added to make a check pass
- [ ] `pnpm format` run on the changed files
- [ ] One topic only, under about 400 changed lines (lockfile and assets excluded), or the split was discussed

### Accessibility (WCAG 2.2 AA)

- [ ] Every action works with the keyboard, with a visible focus and an accessible label
- [ ] Everything shown in the 3D scene has an HTML equivalent for screen readers
- [ ] Text contrast is at least 4.5:1, and no information relies on colour alone
- [ ] With `prefers-reduced-motion`, camera transitions and animations are reduced or removed
- [ ] Sound never starts on its own (only while a record spins), and the mute control stays reachable

### Content and text

- [ ] No hard-coded UI text: it comes from the typed dictionary or from the content's `fr.md` / `en.md`, in French and English
- [ ] Nothing invented about the developer: placeholder content is clearly marked as such

### Documentation

- [ ] "How to check it" filled in for any visible change
- [ ] `CHANGELOG.md` entry for a notable change
- [ ] Docs in `docs/` updated, and an ADR in `docs/adr/` for an architecture choice
- [ ] "AI usage" section of the README updated if an AI tool contributed notably

### Dependencies, assets and security

- [ ] Any new dependency is justified in the summary: what it is for, and why existing code or dependencies are not enough
- [ ] Any external asset is under a free, verifiable licence and listed in `CREDITS.md`
- [ ] No secret committed; any new environment variable is documented in `.env.example` with a harmless value
- [ ] No tracker, analytics, cookie or third-party script added
