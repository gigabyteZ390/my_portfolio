# 0001. Tech stack

- Status: Accepted
- Date: 2026-12-15
- Deciders: Raphaël (project owner)
- Issue: #9

## Context

The site is a portfolio for recruiters, built as a 3D scene on a vinyl theme: a
studio with a turntable and a record crate, where each record is a project, an
experience or a course. A record leaves the crate on hover, its sleeve shows a
summary on click, and once on the turntable a projector shows its full content
on the wall. The camera is always guided, never free.

Constraints that drive the stack:

| Constraint              | What it means for the stack                                                                                                                                                                                       |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **3D and HTML mixed**   | A screen reader sees nothing inside a `<canvas>`, so every piece of information and every action of the scene needs an HTML equivalent (WCAG 2.2 AA). The projected content and the interface are also HTML text. |
| **Two languages**       | Every displayed text is in French and English, from a typed interface dictionary or from each record's `fr.md` and `en.md`.                                                                                       |
| **Static site**         | One page, one scene, no account, no server-side data. The site is served as static files.                                                                                                                         |
| **Easy to change**      | The owner changes their mind often: code must be easy to modify or remove, and content (records) is kept apart from the scene.                                                                                    |
| **Checked on every PR** | Lint, type check, unit tests, build and an accessibility audit run in CI.                                                                                                                                         |
| **People**              | The owner already knows React and TypeScript. Agents write much of the code, so mistakes must be caught by tools rather than by review alone.                                                                     |

The repository is created with no 3D yet (an empty waiting page). This ADR
records both what is installed now and what is chosen for the 3D work that
follows, so the choice is not reopened at that point.

## Options considered

### 3D library

#### [three.js](https://threejs.org/docs/) alone

- Pros:
  - the reference WebGL library on the web, with no layer on top;
  - fewest dependencies.
- Cons:
  - the scene graph is imperative: every change of interface state (selected
    record, language, reduced motion) has to be synced into the scene by hand,
    and objects, listeners and GPU resources disposed of by hand;
  - the HTML equivalents of the scene would live in React (or in plain DOM code)
    while the scene lives outside it, with glue code between the two.

#### [React Three Fiber](https://r3f.docs.pmnd.rs/getting-started/introduction) (R3F), with [drei](https://drei.docs.pmnd.rs/)

- Pros:
  - a React renderer for three.js: the scene is written as React components, in
    the same tree as the HTML interface, so both read the same state and the
    same dictionary;
  - mounting and unmounting follow React, and R3F disposes of the three.js
    objects it creates when they unmount;
  - any three.js feature stays available, since R3F renders three.js objects
    directly;
  - drei adds ready-made helpers, such as [`Html`](https://drei.docs.pmnd.rs/misc/html)
    to place DOM content in the scene (useful for the projection);
  - same React and TypeScript the owner already knows, and a dedicated ESLint
    plugin ([`@react-three/eslint-plugin`](https://github.com/pmndrs/react-three-fiber/tree/master/packages/eslint-plugin)).
- Cons:
  - one more layer to learn and debug: problems can come from React, R3F or
    three.js;
  - per-frame updates must not go through React state, or every frame triggers
    a re-render (see [performance pitfalls](https://r3f.docs.pmnd.rs/advanced/pitfalls));
  - R3F releases follow React's major versions, so a React upgrade may have to
    wait for R3F.

#### [Threlte](https://threlte.xyz/)

- Pros: the same declarative approach as R3F, for Svelte, on top of three.js.
- Cons: the whole interface would be in Svelte, which the owner does not use;
  the React foundation would be thrown away.

#### [Babylon.js](https://doc.babylonjs.com/)

- Pros: a full engine (physics, GUI, inspector, scene tools), backed by
  Microsoft.
- Cons: much more than a scene of a few simple objects needs; its official API
  is imperative, with the same glue problem as three.js alone; its in-canvas GUI
  does not replace the HTML equivalents required for accessibility.

### Scene state

[Zustand](https://zustand.docs.pmnd.rs/) is chosen for scene state (selected
record, camera step, sound on or off) when the scene arrives. It comes from the
same collective as R3F, keeps state outside the React tree, and lets a
component read it in R3F's frame loop without a re-render. React context alone
would re-render every consumer on each change.

### Build tool

#### [Vite](https://vite.dev/guide/)

- Pros: dev server and production build in one tool, output is plain static
  files in `dist/`; first-class React and TypeScript support; Vitest reuses its
  configuration.
- Cons: no routing, server rendering or content collections: anything beyond
  bundling (for example loading each record's Markdown) is ours to add.

#### [Next.js](https://nextjs.org/docs)

- Pros: routing, server rendering, image optimisation, a large ecosystem.
- Cons: built around a server; a static site needs
  [static export](https://nextjs.org/docs/app/guides/static-exports), where
  server-only features are not available. A `<canvas>` scene renders only in
  the browser anyway, so its server features would bring nothing.

#### [Astro](https://docs.astro.build/en/getting-started/)

- Pros: static by default, ships no JavaScript unless asked, and has
  [content collections](https://docs.astro.build/en/guides/content-collections/)
  that suit Markdown content like the records'.
- Cons: designed for content pages with small interactive
  [islands](https://docs.astro.build/en/concepts/islands/); here the page is one
  full-screen interactive island, so Astro would mostly be a layer around a
  React app.

### Interface languages

#### [i18next](https://www.i18next.com/) (with [react-i18next](https://react.i18next.com/))

- Pros: plurals, interpolation, formatting, lazy loading, language detection
  plugins; keys can be [typed](https://www.i18next.com/overview/typescript).
- Cons: a runtime library and its configuration for a few interface labels;
  typing the keys takes extra setup.

#### Typed dictionary in plain TypeScript

- Pros: no dependency; one `Dictionary` interface and one object per language
  declared with [`satisfies`](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html#the-satisfies-operator),
  so `pnpm typecheck` fails when a key is missing or unknown in any language.
- Cons: no plural rules, interpolation or lazy loading built in; they would have
  to be written (for example with the browser's
  [`Intl`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl)
  APIs) if needed.

### Lint and format

#### [ESLint](https://eslint.org/docs/latest/) and [Prettier](https://prettier.io/docs/)

- Pros: runs ESLint plugins, including
  [typescript-eslint](https://typescript-eslint.io/)'s type-checked rules,
  [`eslint-plugin-react-hooks`](https://react.dev/reference/eslint-plugin-react-hooks)
  and, once R3F is added, the React Three Fiber plugin.
- Cons: two tools and more configuration; type-checked lint rules are slower
  than syntax-only ones.

#### [Biome](https://biomejs.dev/)

- Pros: lint and format in one tool and one configuration.
- Cons: it has its own rule set and does not run ESLint plugins, so the React
  Three Fiber plugin would not be available.

## Decision

| Area             | Choice                                                                                                                                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3D               | **React Three Fiber**, with **drei** for helpers, when the scene arrives. Not installed yet.                                                                                                                              |
| Scene state      | **Zustand**, when the scene arrives. Not installed yet.                                                                                                                                                                   |
| UI               | **React** 19 (`react`, `react-dom` `^19.3.1`).                                                                                                                                                                            |
| Build            | **Vite** (`^8.4.3`, with `@vitejs/plugin-react`), as a static site.                                                                                                                                                       |
| Language         | **TypeScript** in [strict mode](https://www.typescriptlang.org/tsconfig/#strict), plus `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`. Pinned to `6.0.3`: typescript-eslint 8 supports TypeScript below 6.1. |
| Interface text   | **Typed FR/EN dictionary** in `src/i18n/`, no i18n library ([guide](../i18n.md)).                                                                                                                                         |
| Lint and format  | **ESLint** (`^10.17.0`, typescript-eslint `strictTypeChecked`, `eslint-plugin-react-hooks`) and **Prettier** (`^3.10.3`).                                                                                                 |
| Package manager  | **[pnpm](https://pnpm.io/)**, pinned to `12.29.0` in the [`packageManager`](https://nodejs.org/api/packages.html#packagemanager) field of `package.json`, with a committed lockfile.                                      |
| Runtime          | **[Node.js](https://nodejs.org/en/about/previous-releases)** `26.15.0`, pinned in `.node-version` (`engines.node` is `>=26`).                                                                                             |
| Unit tests       | **[Vitest](https://vitest.dev/guide/)** (`^5.1.2`).                                                                                                                                                                       |
| End-to-end tests | **[Playwright](https://playwright.dev/docs/intro)** (`^1.66.0`) with **[`@axe-core/playwright`](https://playwright.dev/docs/accessibility-testing)** (`^4.14.1`) for the WCAG 2.2 A/AA audit.                             |
| CI               | **[GitHub Actions](https://docs.github.com/en/actions)**: install, lint, typecheck, unit tests, build, end-to-end tests ([guide](../ci.md)).                                                                              |

Why these win:

- **R3F** keeps the 3D scene and its HTML equivalents in one React tree, with
  shared state and the same dictionary. That is the core accessibility
  requirement of the project, and the owner already knows React. three.js alone
  and Babylon.js need glue code between the scene and the HTML; Threlte means
  leaving React.
- **Vite**: the site is one static scene with no server need. Vite builds
  exactly that, without the server model of Next.js or the content-page model of
  Astro.
- **Typed dictionary**: there are few interface labels, and a missing
  translation is a compile error rather than a runtime fallback, with no
  dependency.
- **ESLint over Biome**: the React Three Fiber ESLint plugin, and the
  type-checked rules of typescript-eslint already in use.
- **Strict TypeScript, pinned tools and CI**: much of the code is written by
  agents; the compiler, the pinned versions and CI on every pull request catch
  mistakes the same way on every machine.

## Consequences

- **Positive**
  - The scene, its HTML equivalents and the interface share one language (React
    and TypeScript), one state and one dictionary.
  - The build output is static files, which any static host can serve.
  - A missing translation, a type error, a lint error or an axe violation fails
    CI before merge.
  - Same Node and pnpm versions locally and in CI (`actions/setup-node` reads
    `.node-version`, `pnpm/action-setup` reads `packageManager`).

- **Negative, and how it is limited**
  - **Two layers over WebGL (R3F and three.js)**: keep scene components small,
    and drive per-frame changes through refs and R3F's frame loop, not React
    state.
  - **No content tooling from the build tool**: loading each record's metadata,
    `fr.md` and `en.md` has to be built on Vite. That choice gets its own ADR
    when records are added.
  - **No plurals or interpolation in the dictionary**: if the interface needs
    them, use `Intl` or reconsider i18next in a new ADR.
  - **TypeScript is pinned below 6.1** until typescript-eslint supports newer
    versions.
  - **Prettier formatting is not checked by CI yet**: tracked in issue #5.

- **Next**
  - The pull request that adds the scene installs `three`,
    `@react-three/fiber`, `@react-three/drei`, `zustand` and
    `@react-three/eslint-plugin`, each justified in its description.
  - A new ADR is needed for: how record content is loaded, and any change to a
    choice above.
