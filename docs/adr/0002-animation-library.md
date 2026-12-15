# 0002. Animation library

- Status: Proposed
- Date: 2026-12-15
- Deciders: Raphaël (project owner)
- Issue: #23

## Context

Mission 2 needs the arrival shot: a wide view from the door, a short pause,
then the camera moves in until the turntable and the crate are both in frame
([vision](../vision.md#a-visit), epic #21). The next missions chain more
movements: a record slides out of the crate on hover and back when the pointer
leaves, the sleeve turns to face the visitor, the tone arm drops, the record
spins, the projector lights up and the camera moves to the wall. The camera is
always guided, and every action has its camera transition.

[ADR 0001](0001-tech-stack.md) chose React Three Fiber (R3F) and drei but left
the animation library open. What the library has to handle:

| Need                 | What it means here                                                                                                                                                   |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Arrival shot**     | Move the camera position and the point it looks at, after a pause.                                                                                                   |
| **Chained steps**    | One movement starts when the previous one ends (arm, then spin, then projector, then camera).                                                                        |
| **Interruption**     | A visitor can act mid-movement (the pointer leaves a record before it is out, a click during a camera move): the movement must change course without a jump.         |
| **Reduced motion**   | With `prefers-reduced-motion: reduce`, a camera move becomes a cut to its final framing (WCAG 2.3.3, skill `a11y-portfolio`).                                        |
| **R3F's frame loop** | Per-frame changes go through refs and `useFrame`, not React state ([ADR 0001](0001-tech-stack.md#consequences)); a second animation loop must stay in step with R3F. |
| **Licence**          | The code is MIT and the repository public.                                                                                                                           |
| **Size**             | The scene chunk already carries three.js and R3F; the library adds to it.                                                                                            |
| **Maintenance**      | Releases, documentation and the state of the next major version.                                                                                                     |

Versions and documentation were checked on 2026-12-15 (npm registry and the
pages linked below).

**Size, how it was measured.** Each option was bundled alone with esbuild
0.28.2 (`--bundle --minify --format=esm`), with `react`, `react-dom`, `three`
and `@react-three/fiber` left external, then compressed with `gzip -9`. The
entry imports only what the arrival shot would use. Vite's production build may
differ slightly; the order of magnitude is what matters.

## Options considered

### Option A: [Motion](https://motion.dev/docs/animate) (`motion` 15.0.3)

- What it is: the library formerly known as Framer Motion. Its `animate()`
  function animates plain objects, and `motion/three`
  ([docs](https://motion.dev/docs/three)) lets it target three.js cameras,
  meshes, materials and uniforms once registered with
  `animate.addEffect(threeEffect)`.
- Pros:
  - **Sequences**: `animate()` takes an array of steps, with `at` to place a
    step at a time or a label.
  - **Controls**: `stop()`, `complete()` (jump to the end), `time`, `speed`,
    and the animation can be awaited.
  - MIT licence; very active (15.0.3 published on 2026-12-15).
- Cons:
  - **No supported R3F integration**: the
    [React Three Fiber page](https://motion.dev/docs/react-three-fiber) is
    marked deprecated, built on `framer-motion-3d` and React 18 only. The
    supported route is the vanilla `animate()` driven from our own code.
  - **Its own frame loop** ([`frame`](https://motion.dev/docs/frame)): Motion
    writes three.js values in its `preRender` step, outside R3F's `useFrame`.
  - **Reduced motion is React-only**:
    [`useReducedMotion`](https://motion.dev/docs/react-use-reduced-motion) and
    [`MotionConfig`](https://motion.dev/docs/react-motion-config) apply to
    Motion's React components, not to `animate()`. The cut would be our code.
  - The [`animate` page](https://motion.dev/docs/animate) says the three.js
    integration is in "Motion+ early access" (paid), while the
    [three.js page](https://motion.dev/docs/three) and the published package
    (15.0.3 ships `motion/three`) treat it as part of the free package.
  - Largest measured size: **31.8 kB** gzip (`animate` + `threeEffect`).

### Option B: [GSAP](https://gsap.com/docs/v3/) (`gsap` 3.15.1)

- Pros:
  - **Timelines** are its core feature
    ([Timeline](https://gsap.com/docs/v3/GSAP/Timeline)): chaining, labels,
    a position parameter (`"<"`, `">"`, `"+=1"`), `pause()`, `progress(1)` to
    jump to the end, `kill()`. Best fit of the four for long choreographed
    sequences.
  - Tweens target any object, so `gsap.to(camera.position, { … })` works
    ([Tween](https://gsap.com/docs/v3/GSAP/Tween)).
  - **Reduced motion** is documented:
    [`gsap.matchMedia()`](<https://gsap.com/docs/v3/GSAP/gsap.matchMedia()>)
    with a `(prefers-reduced-motion: reduce)` condition, and the docs' own
    example sets `duration: 0` to skip to the end.
  - Its loop can be driven from R3F: remove GSAP's ticker and call
    [`gsap.updateRoot(time)`](<https://gsap.com/docs/v3/GSAP/gsap.updateRoot()>)
    from `useFrame` (documented as "only intended for advanced users").
  - [`@gsap/react`](https://gsap.com/resources/React) (`useGSAP`) reverts
    animations on unmount.
- Cons:
  - **Not open source.** The
    [Standard "No Charge" licence](https://gsap.com/standard-license) is free
    for websites, plugins included, but proprietary: Webflow owns it, it
    forbids uses that compete "with Webflow's visual animation building
    capabilities", and Webflow may amend it. Allowed here, but it is the only
    non-MIT dependency the site would ship.
  - **Interruption is manual**: a new tween starts from the current value, but
    the running one has to be killed or overwritten by our code, and speed is
    not carried over.
  - A 4.0 line is published on npm as a beta (`4.0.0-beta.6`, 2026-12-11)
    while the docs and blog cover 3.15 only: a major upgrade is coming without
    documented breaking changes yet.
  - Measured size: **27.7 kB** gzip (core, timelines included).

### Option C: [maath](https://www.npmjs.com/package/maath/v/0.10.8) `easing.damp*` (`maath` 0.10.8)

- What it is: math helpers from pmndrs (the R3F team). `easing.damp`, `damp3`,
  `dampLookAt`, `dampE`, `dampQ`… move a value towards a target, a little each
  frame, from inside `useFrame`.
- Pros:
  - **Runs in R3F's frame loop**: no second loop. Each call takes the frame
    `delta` ("for refreshrate independence", in the type definitions) and
    returns `true` while the value is still moving.
  - **Interruption is free**: changing the target mid-way bends the movement
    towards the new one from where it is, with no jump. This matches hover on a
    record and a guided camera that goes from one shot to another.
  - **Reduced motion is trivial**: copy the target instead of damping towards
    it.
  - **Already in the tree**: `@react-three/drei` 10.7.9 depends on
    `maath ^0.10.8`. Using it directly adds no new code to download beyond
    what is imported: **1.0 kB** gzip (`damp3` + `dampLookAt`).
  - MIT licence.
- Cons:
  - **No timeline**: chaining is our code (start the next step when the
    previous one returns `false`), and there is no exact duration, only an
    approximate `smoothTime`. A pause is a timer, not a timeline label.
  - **Maintenance is in transition**: the last stable release, 0.10.8, dates
    from 2024-07-07. The GitHub repository now serves `pmndrs/math`, published
    as a new package [`math`](https://github.com/pmndrs/math) (0.1.0, with a
    different API: `spring.damp` in `math/time`). The `easing` functions are
    documented only by their type definitions and drei's usage, not by the
    current README.

### Option D: [`@react-spring/three`](https://www.react-spring.dev/docs/guides/react-three-fiber) (10.1.2)

- Pros:
  - **Built for R3F** by the same group: `animated.mesh` and springs on three.js
    props, and fixes for R3F's `frameloop="demand"` in 10.1.1
    ([releases](https://github.com/pmndrs/react-spring/releases)).
  - **Chaining**: an array or an async function as `to`
    ([async animations](https://www.react-spring.dev/docs/advanced/async-animations)).
  - **Reduced motion**: [`useReducedMotion`](https://www.react-spring.dev/docs/utilities/use-reduced-motion)
    and `Globals.assign({ skipAnimation: true })`, which makes every spring
    jump to its goal.
  - MIT licence. Measured size: **15.6 kB** gzip.
- Cons:
  - **Spring physics, not durations**: a pause and an exact timing are harder
    to express than with a timeline.
  - **Animation drives React props**: the `animated` components hide where the
    per-frame update happens, against ADR 0001's "refs and `useFrame`" rule;
    the imperative API exists but is the less documented path.
  - **Mid-transition**: v11 is in beta (beta.3, 2026-11-26) with breaking
    changes (ESM-only, removed targets, `useTransition` deprecated). The
    [`Globals` page](https://www.react-spring.dev/docs/advanced/globals) is a
    404 at the time of writing.

### Summary

| Criterion          | Motion                  | GSAP                        | maath `damp*`                | react-spring/three  |
| ------------------ | ----------------------- | --------------------------- | ---------------------------- | ------------------- |
| Arrival shot       | Yes                     | Yes                         | Yes (pause = timer)          | Yes                 |
| Chained steps      | Sequences               | **Timelines**               | Our code                     | Async `to`          |
| Interruption       | Stop and restart        | Kill and restart            | **Retarget, no jump**        | Retarget            |
| Reduced motion cut | Our code (`complete()`) | `matchMedia`, `progress(1)` | **Copy the target**          | `skipAnimation`     |
| R3F frame loop     | Own loop (`preRender`)  | Own loop, can be driven     | **Inside `useFrame`**        | Own loop, R3F-aware |
| Licence            | MIT                     | **Proprietary, no charge**  | MIT                          | MIT                 |
| Size (gzip)        | 31.8 kB                 | 27.7 kB                     | 1.0 kB (already in the tree) | 15.6 kB             |
| Maintenance        | Very active             | Active, 4.0 in beta         | **Stale, being renamed**     | Active, v11 in beta |

## Decision

**Proposed: GSAP 3 (`gsap` `^3.15.1`), used only through one animation module
of ours.** All four options can produce the camera and object movements of the
[vision](../vision.md#a-visit); the choice is about which ones are easiest to
write, tune and check.

Why it wins for this project:

- **The visit is a series of scripted sequences.** Put a record on: the arm
  drops, then the record spins, then the projector lights up, then the camera
  moves to the wall. Timelines, labels and the position parameter express that
  directly; with maath or react-spring the chaining is our code.
- **Durations are explicit, in seconds.** Every visible duration is proposed to
  the owner before it is kept (`CLAUDE.md`); "the arm drops in 0.8 s" maps to
  one value in a timeline, where maath only has an approximate `smoothTime`.
- **Reduced motion has one rule for every movement**: jump a timeline to its
  end (`progress(1)`), which gives the final framing at once.
- **Documented and maintained**: complete docs for timelines, `matchMedia`, the
  ticker and React (`useGSAP`), regular 3.x releases.

What it costs, accepted with the owner:

- **Proprietary licence**, free of charge for this use: the only non-MIT code
  the site ships. Webflow may amend it; if it ever forbids this use, the
  animation module is rewritten with Motion (MIT, with sequences), the closest
  alternative.
- **A second animation loop** next to R3F's (see Consequences).
- **Interruption is our code**: kill the running tween, start a new one from
  the current value.
- **27.7 kB gzip** more in the scene chunk.

## Consequences

- **Positive**
  - Sequences and their durations are written as data a reviewer can read and
    the owner can tune.
  - One rule for reduced motion: every timeline can be sent to its end.

- **Negative, and how it is limited**
  - **The library is replaceable in one place.** Only the animation module
    (planned as `src/scene/animation/`, created by #27) imports GSAP. Scene
    components ask for a named shot or sequence and can know when it ends;
    they never call GSAP. Changing library means rewriting that module only.
  - **Two loops**: GSAP updates values on its own `requestAnimationFrame`,
    R3F renders on its own. #27 drives GSAP from R3F's frame instead
    (`gsap.ticker.remove(gsap.updateRoot)`, then `gsap.updateRoot(time)` in
    `useFrame`, as documented in
    [`updateRoot`](<https://gsap.com/docs/v3/GSAP/gsap.updateRoot()>)), so a
    value and the frame that shows it never drift apart; if that proves
    fragile, GSAP keeps its ticker and the module says why.
  - **Reduced motion is read in that module** (`matchMedia`), once, so every
    movement gets the same cut, and a test can force it.
  - **Interruption**: the module kills the running tween of an object before
    starting the next one, so a hover that ends mid-way turns back without a
    jump. Checked on the record hover in mission 5.
  - **Licence**: recorded here; checked again at each major upgrade.
  - **GSAP 4 is in beta**: the range stays on `^3`; moving to 4 is a separate
    change once it is released with its migration notes.

- **Next**
  - #27 installs `gsap` and creates the animation module with the arrival shot
    and its reduced-motion cut. Whether `@gsap/react` (`useGSAP`, cleanup on
    unmount) is worth a dependency is decided there.
