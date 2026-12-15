# Accessibility of the 3D scene

The site is a 3D room drawn in a WebGL canvas: side A, the studio (crate with dividers, records, turntable, ceiling projector), and side B, the listening room behind a door. This file keeps what WCAG 2.2 AA and the project rules require from such a scene. The patterns below describe the behaviour to reach; how it looks (layout, colours, durations) is the developer's choice: propose, do not decide.

## The canvas and its HTML equivalent

A screen reader sees nothing in a canvas, and the keyboard cannot reach a mesh. The HTML equivalent is therefore not an extra: it is the only version of the site for part of its visitors, and it must be complete.

- **One source of content.** The scene and the HTML read the same record data (metadata, `fr.md`, `en.md`). The HTML is built from that data, never written by hand next to the scene, so a record added to the content shows up in both without touching the code.
- **Structure.** The records are a real list, grouped by divider, each group under a heading named after the divider. Each record is a native `<button>` (or `<a>` if it has its own URL) named with its title.
- **Same states.** Every state of the scene has its HTML state: record out of the crate, sleeve shown with its summary, record playing, content projected, side A or side B. The scene follows the HTML state, not the other way round: keep one state (for example a store) that both read.
- **No duplicate announcements.** When the HTML carries everything, the canvas is `aria-hidden="true"` and never focusable.
- **Loading.** While the scene loads, the HTML is already usable; the progress is announced in a `role="status"` region, and a failed WebGL context leaves the HTML version working, with a short message from the dictionary.

Check: open the page with the canvas removed (or WebGL disabled). Everything a visitor can learn or do must still be there.

## Keyboard navigation through the scene

| Pointer action                    | Keyboard equivalent                                   | Expected                                                                                   |
| --------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Hover a record                    | Focus its button (Tab, or arrow keys inside the list) | Same effect as hover; nothing opens, no sound                                              |
| Click a record                    | Enter or Space on its button                          | The sleeve and its summary are shown; the focus moves to the summary heading               |
| Place the record on the turntable | A "Play" button in the sleeve view                    | The record spins, the sound starts, the content is projected; announced in a status region |
| Close or go back                  | Escape, and a visible "Back" button                   | Previous state; the focus returns to the record that was opened                            |
| Go through the door               | A button named after the destination                  | Camera turns to side B; the focus moves to the first element of side B                     |

- **Visible focus.** The focused element is always visible (WCAG 2.4.7 and 2.4.11). If the HTML layer is visually hidden, it appears when it holds the focus, or the scene shows an equivalent highlight with at least 3:1 contrast against what surrounds it. Which one is a design choice.
- **Accessible names.** They come from the content (record title, divider name) or from the dictionary (buttons such as "Play", "Back", "Mute"), in the current language, never written in a component. The name contains the visible text (2.5.3).
- **Focus and camera.** A camera move never takes the focus away, and the focus never lands on an element hidden behind the camera. Move the focus after the transition, or immediately when reduced motion is on.
- **Roving focus.** With many records, a list where Tab enters once and the arrow keys move between records keeps the tab order short. The keys must then be discoverable: propose how to tell the visitor.

## Reduced motion

`prefers-reduced-motion: reduce` covers camera transitions and animations (WCAG 2.3.3, required here by the project rules; 2.2.2 for anything longer than 5 seconds).

- Read it once in a shared place (`window.matchMedia("(prefers-reduced-motion: reduce)")`) and listen to its `change` event; every animation reads that one value instead of querying it again.
- Camera transitions become a cut or a short fade, with no zoom or pan. The final framing is the same, only the path changes.
- Ambient or looping animations (a spinning record, a light moving) are reduced or stopped. The state they show ("playing") stays visible by other means: a label, an icon.
- No parallax, no camera sway, no motion that follows the pointer.
- Test it: Playwright runs with `test.use({ reducedMotion: "reduce" })`; check the end state is reached and focus is placed right.

## Sound

- **Never on its own.** Sound starts only when a record spins, after an explicit user action. Never on page load, never on hover or focus (WCAG 1.4.2, and browsers block it anyway).
- **Stops with the record.** Taking the record off, closing it, or leaving the room stops its sound.
- **Mute always reachable.** A native `<button>` with a name from the dictionary and its state in `aria-pressed`, at a fixed place, visible in every state of the scene, never only in the canvas, and early in the tab order. The state is shown by more than colour (icon and text), and stays the same from one record to the next.
- **No information by sound only.** What is playing is shown as text and announced in a status region.
- Test it: in Playwright, check that no `<audio>` is playing and no `AudioContext` is running before a record is played, and that the mute button is reachable by keyboard from every state.

## Projected content

The full content of a record, projected on the wall, is HTML text rendered from `fr.md`/`en.md`: headings, paragraphs, lists, links, images with their alternative text.

- It is not drawn into a texture as its only copy. If it is placed inside the 3D view (a DOM element positioned over the wall), it stays real DOM text.
- Heading hierarchy continues the page: the record title is the heading of the opened record, and the content headings sit below it.
- Contrast is measured on the HTML colours against the background actually behind the text.
- At 200 % zoom or 320 px wide, a projection in perspective does not reflow: provide a flat reading view of the same HTML (1.4.4, 1.4.10).
- Links in the content are real links with a meaningful text; a link that opens a new tab says so.

## French, English and `lang`

- `<html lang>` follows the language shown; it is set in `src/main.tsx` and must change with a language switch, together with `document.title`.
- Every displayed text and every accessible name comes from the typed dictionary or from the content files of the current language. No text in components, including `aria-label`, `alt` and status messages.
- A passage in the other language inside the content (song or album title, quote) carries its own `lang` (3.1.2). Propose a convention for marking it in the Markdown when the case first comes up.
- The language switch is a native control named in both languages' terms (for example "Français" / "English", each with its own `lang`), and its state is exposed.

## Before calling a scene feature done

1. Do the whole path with the keyboard only, with a visible focus at every step.
2. Do it with a screen reader, at least the main state: names, states and announcements.
3. Do it with `prefers-reduced-motion: reduce`.
4. Check that no sound plays before a record spins, and that mute is reachable from every state.
5. Run the axe end-to-end tests and check the new colours with `scripts/contrast.py`.
6. Write down the known limits: they go into the accessibility statement.
