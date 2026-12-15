---
name: a11y-portfolio
description: Accessibility of this 3D vinyl portfolio to WCAG 2.2 level AA (RGAA). Covers accessible design, audits, fixes and the evidence (axe/Lighthouse audit with before/after, screen reader test protocol, accessibility statement). Use it whenever you create or review anything in the scene or around it, even if the word "accessibility" is never said: the 3D canvas and its HTML equivalent, camera transitions and animations, records, the crate and its dividers, the turntable, sound and the mute control, the projected content, the language switch, a palette or colours; or when the talk is about contrast, focus, keyboard, aria, screen reader, accessible name, reduced motion, autoplay, zoom, `lang`, axe, Lighthouse, RGAA or the accessibility statement.
---

# Portfolio accessibility

The project rules require WCAG 2.2 AA. This site has a trap of its own: the whole experience lives in a WebGL canvas, and a canvas is a blank image to a screen reader and a dead zone to the keyboard. Planned from the start, an HTML equivalent of the scene costs little. Bolted on at the end, it means rewriting how the scene reads its content and handles input. The site-specific traps are in `references/scene.md`.

## Scope

| Surface                          | Standard    | Content                                                                                                 |
| -------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------- |
| HTML interface                   | WCAG 2.2 AA | Waiting page, language switch, mute control, any panel or overlay                                       |
| 3D scene (canvas)                | WCAG 2.2 AA | Side A (studio: crate, dividers, records, turntable, projector), side B (listening room), camera moves  |
| HTML equivalent of the scene     | WCAG 2.2 AA | Every piece of information and every action of the scene, reachable with a keyboard and a screen reader |
| Record content (`fr.md`/`en.md`) | WCAG 2.2 AA | Sleeve summary and projected content, rendered as HTML text                                             |

**Minimum requirements of the project**: every piece of information and every action of the scene has an HTML equivalent; records can be browsed and opened with the keyboard, with a visible focus and an accessible name; text contrast of at least 4.5:1; information never carried by colour alone; reduced or no camera transitions and animations with `prefers-reduced-motion`; sound never starts on its own, only when a record spins, and a mute control is always reachable.

**Evidence**: automated audit (axe, already in the end-to-end tests, and Lighthouse) with the fixes made; screen reader test of the main path (browse the records, open one, play it, read its content, mute); accessibility statement (level reached, known limits, planned actions).

## References

- `references/criteria.md`: the WCAG 2.2 AA criteria kept for this site, how to check them in the code, and the traps of a 3D page. Read it for any design or audit.
- `references/scene.md`: the canvas and its HTML equivalent, keyboard navigation through the scene, reduced motion, sound, projected content, FR/EN. Read it as soon as the scene, the camera, a record, the sound or the projection is involved.
- `references/deliverables.md`: templates for the audit report, the screen reader test protocol and the accessibility statement. Read it to produce the evidence.
- `scripts/contrast.py`: computes WCAG contrast ratios. Use it instead of judging by eye:
  `python3 .claude/skills/a11y-portfolio/scripts/contrast.py "#1a1a1a:#ffffff" "#767676:#f5f5f5"`

## Pick the mode

Infer the mode from the request. When in doubt, start with an audit.

### 1. Design (before coding)

This mode pays off the most early on. Before writing a scene interaction, a component or a palette, give the accessibility decisions to take right away:

- which native HTML element carries the action;
- which accessible name, and which dictionary key it comes from;
- what the HTML equivalent of the scene state is;
- where the focus goes before and after the action;
- which `aria-live` announcement, if any;
- what happens with `prefers-reduced-motion`;
- whether sound is involved, and how it is stopped.

The structuring decision is the HTML equivalent of the scene: the scene and the HTML read the same content data, and every action goes through a real `<button>` or `<a>`, never only through a click on a mesh. A visible choice (focus style, layout of the HTML layer, motion replacement) is the developer's to make: propose options, do not decide. If a decision shapes the architecture, propose an ADR in `docs/adr/`.

### 2. Audit (read only)

1. **Inventory** the surfaces: pages, scene states (crate, record out of the crate, sleeve shown, record playing, projection, side B), HTML controls, overlays.
2. **Static review** with `references/criteria.md` and `references/scene.md`: apply the checks given for each criterion. Record every issue with `file:line`.
3. **Automated tools**, if the app runs locally. Use the tools already in the project first: `e2e/` runs `@axe-core/playwright` with the WCAG 2.2 A/AA tags, in CI too. Extend those tests to the new states (record opened, playing, reduced motion) rather than auditing by hand once. For a one-off check:
   - `npx @axe-core/cli <url>`;
   - `npx lighthouse <url> --only-categories=accessibility --output=json --output-path=<file>`.

   axe and Lighthouse see nothing inside the canvas: they only audit the HTML around it. Ask before adding a dependency to the project.

4. **Contrast**: collect the colours actually used (CSS variables, theme, the HTML layer over the scene) and run the text/background and component/background pairs through `scripts/contrast.py`.
5. **What needs a human** (screen reader, real zoom, how the motion feels): list it, without concluding in the tester's place.

Write the report with the template in `references/deliverables.md`. Severity:

- **blocker**: prevents browsing or opening a record, reading its content, or stopping the sound, that is the path a recruiter follows;
- **major**: a strong hindrance elsewhere;
- **minor**: the rest.

### 3. Fix

Only on request, after an audit or for a precise issue. Follow the repository workflow (ticket and GitHub issue, branch, PR) and cite the WCAG criterion fixed in the commit and the PR. These references then feed the "with the fixes made" part of the report. Fix the cause in the shared code rather than record by record: a missing name in the component that renders every record is fixed once for all of them, and a record never gets a special case in the scene code.

### 4. Produce the evidence

Store it in `docs/accessibility/` (templates in `references/deliverables.md`):

- `audit-<date>.md`: tool results before the fixes, fixes with their PR links, results after the fixes.
- `screen-reader-test.md`: Claude writes the protocol. The test itself is done by the developer with a real screen reader. Never fill in the results in their place.
- `statement.md`: written only from audits and tests actually done.

## Honest conclusions

Automated tools catch only part of the issues, about a third, and none inside a canvas. A Lighthouse score of 100 does not prove conformance. Never write "conformant" without grounds. Talk about the criteria checked, the method and the scope. A "partially conformant" statement that honestly lists its limits is worth more than a claimed conformance that a recruiter using a screen reader takes apart in one minute.
