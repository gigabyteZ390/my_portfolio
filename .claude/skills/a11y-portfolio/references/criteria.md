# WCAG 2.2 AA criteria for the portfolio

RGAA is built on the WCAG criteria. The criteria added in WCAG 2.2 (2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8) must be checked even if the RGAA version at hand does not list them yet, since the project targets WCAG 2.2 AA.

The `git grep` commands below target HTML, JSX and TSX. They find candidates, not verdicts: look at each result.

## Contents

1. [Traps of this site](#1-traps-of-this-site)
2. [Screen readers and structure](#2-screen-readers-and-structure)
3. [Contrast and colour](#3-contrast-and-colour)
4. [Images and the canvas](#4-images-and-the-canvas)
5. [Forms](#5-forms)
6. [Keyboard and focus](#6-keyboard-and-focus)
7. [Pointer, zoom and layout](#7-pointer-zoom-and-layout)
8. [Time, motion, sound](#8-time-motion-sound)

---

## 1. Traps of this site

These points come straight from the product. They are the easiest to miss and the first thing a screen reader user hits. `references/scene.md` gives the details and the patterns.

**Canvas: 1.1.1 Non-text content (A), 1.3.1 Info and relationships (A), 4.1.2 Name, role, value (A).** The content of a canvas is invisible to screen readers and the meshes in it cannot take the keyboard focus. Every record, divider, sleeve summary, projected content and action of the scene also exists as HTML: a list of records grouped by divider, real buttons, real headings. A click on a mesh is never the only way to do something.

**Focus on hidden controls: 2.4.7 Focus visible (AA), 2.4.11 Focus not obscured (AA, new in 2.2).** An HTML layer hidden with a "visually hidden" class works for screen readers but leaves a sighted keyboard user with an invisible focus. Every focusable element is visible when it has the focus, either itself or through an equivalent highlight in the scene, and is not covered by the canvas or an overlay. How it looks is the developer's choice.

**Camera moves: 2.3.3 Animation from interactions (AAA, required here by the project rules) and 2.2.2 Pause, stop, hide (A).** Every action triggers a camera transition, and large zooms and pans are what trigger vestibular disorders. With `prefers-reduced-motion: reduce`, transitions are reduced or replaced (cut, short fade). An animation that lasts more than 5 seconds and starts on its own (a spinning record, a looping projection) can be paused or stops.

**Sound: 1.4.2 Audio control (A).** Sound starts only when a record spins, after a user action, never on page load. A mute control, a native button with a name, stays reachable with the keyboard and visible from every state of the scene.

**Announcements: 4.1.3 Status messages (A).** "Record out of the crate", "Now playing: …", "Sound muted", "Loading the scene…": these changes are announced with `role="status"` or `aria-live="polite"` (`assertive` only for something urgent), without moving the focus.
Check: `git grep -nE 'aria-live|role="(status|alert)"'`. No result while the scene changes state: ❌.

**Projected content.** The full content of a record is shown on the wall by a projector. If it is drawn into a texture, it is unreadable for a screen reader, cannot be zoomed, and its contrast cannot be checked. It is rendered as HTML text from `fr.md`/`en.md`.

## 2. Screen readers and structure

| Criterion                        | What we expect here                                                                                                                                    | Check                                                                                       |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 1.3.1 Info and relationships (A) | Semantic HTML: `<main>`, `<nav>`, `<header>`, real lists for the records, a heading per divider, native `<button>` and `<a>`                           | `git grep -nE '<(div\|span)[^>]*on(Click\|PointerDown\|PointerUp)'` (non-native clickables) |
| 2.4.6 Headings and labels (AA)   | One `<h1>` per page, no skipped level; the opened record's title is a heading                                                                          | List `<h1>`…`<h6>` per state                                                                |
| 2.4.2 Page titled (A)            | `document.title` from the dictionary, updated when the language changes, and when a record is opened if it acts as a page                              | `git grep -n 'document.title'`                                                              |
| 3.1.1 Language of page (A)       | `<html lang>` matches the language shown (set in `src/main.tsx`)                                                                                       | `git grep -n 'documentElement.lang'`                                                        |
| 3.1.2 Language of parts (AA)     | A passage in the other language (a song or album title, a quote) carries its own `lang`                                                                | Read the content files and the rendered HTML                                                |
| 4.1.2 Name, role, value (A)      | Every control has an accessible name from the dictionary or the content; a custom control exposes its role and state (`aria-pressed`, `aria-expanded`) | `<button>` with no visible text and no `aria-label`; mute button without its state          |
| 2.5.3 Label in name (A)          | The accessible name contains the visible text (a divider labelled "Projects" ⇒ name starting with "Projects")                                          | Compare visible text and `aria-label`                                                       |

## 3. Contrast and colour

| Criterion                     | Threshold                                                                                                                 | Where to look                                                              |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 1.4.3 Contrast (minimum) (AA) | 4.5:1 for body text; 3:1 for large text (≥ 24 px, or ≥ 18.66 px bold)                                                     | HTML layer over the scene, sleeve summary, projected content, waiting page |
| 1.4.11 Non-text contrast (AA) | 3:1 for UI components and meaningful graphics: button borders, focus ring, mute icon, the highlight of the focused record | Control styles, scene highlight colours                                    |
| 1.4.1 Use of colour (A)       | Never colour alone: the playing record, the muted state, the current divider are also shown by text, an icon or a shape   | States of records and controls                                             |

Text over the 3D scene has a background that moves with the lighting and the camera: give it a solid or near-solid background, and measure against the worst case. Run every pair through `scripts/contrast.py`. Never round up: 4.49:1 fails.

## 4. Images and the canvas

1.1.1 Non-text content (A):

- **The canvas**: when the HTML equivalent carries everything, the canvas is `aria-hidden="true"` and out of the tab order, so it is not announced twice. If it stays exposed, it gets `role="img"` and a short name from the dictionary.
- **Sleeve image** next to the record title: decorative, so `alt=""`. **Sleeve image alone**: `alt` = record title.
- **Images inside the content** (`fr.md`/`en.md`): their alternative text is written in the content, in each language.
- **Button icons** (mute, close): the name is on the button, the icon is `aria-hidden="true"`.

Check: `git grep -nP '<img(?![^>]*\balt=)'` (images without `alt`), then judge every `alt` present.

## 5. Forms

The site has no form for now. If one is added (for example a contact form):

| Criterion                         | Expected                                                                                                              |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| 3.3.2 Labels (A)                  | A visible `<label for>` on every field; a placeholder is not a label                                                  |
| 3.3.1 Error identification (A)    | An explicit text message tied to the field with `aria-describedby`, field in `aria-invalid="true"`, message announced |
| 3.3.3 Error suggestion (AA)       | The message suggests a fix ("The email needs an @, for example name@example.com"), not just "Error"                   |
| 1.3.5 Identify input purpose (AA) | `autocomplete` on personal fields (`name`, `email`)                                                                   |

Check: `git grep -nE 'aria-describedby|aria-invalid'`. No result while the repository has a form: ❌.

## 6. Keyboard and focus

| Criterion                                       | Expected                                                                                                                                                                   |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.1.1 Keyboard (A) / 2.1.2 No keyboard trap (A) | Browse the records, open one, play it, read its content, close it, mute, switch language, go to side B: all with the keyboard, with no trap in an opened record or overlay |
| 2.1.4 Character key shortcuts (A)               | A single-letter shortcut (for example "M" to mute) can be turned off or remapped, or only works when its control has the focus                                             |
| 2.4.3 Focus order (A)                           | Logical order; no positive `tabindex` (`git grep -nE 'tabIndex=\{?"?[1-9]'`); after a camera move the focus is where the user expects it                                   |
| 2.4.7 Focus visible (AA)                        | Never `outline: none` without a replacement (`git grep -nE 'outline:\s*(none\|0)'`); see the hidden-controls trap (§1)                                                     |
| 2.4.11 Focus not obscured (AA, new in 2.2)      | The focused element is not hidden by the canvas, the projection or an overlay                                                                                              |
| 3.2.1 On focus (A)                              | Focusing a record may lift it out of the crate (same as hover), but never opens it, starts the sound or moves the camera far away                                          |

## 7. Pointer, zoom and layout

| Criterion                                    | Expected                                                                                                                            |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 2.5.7 Dragging movements (AA, new in 2.2)    | If a record is dragged onto the turntable, a single click (and a button) does the same                                              |
| 2.5.8 Target size (minimum) (AA, new in 2.2) | At least 24 × 24 CSS px or equivalent spacing for HTML controls                                                                     |
| 2.5.2 Pointer cancellation (A)               | Actions fire on release (`click`), not on `pointerdown`                                                                             |
| 1.4.4 Resize text (AA)                       | 200 % zoom keeps every text readable; never `user-scalable=no` or `maximum-scale=1` (`git grep -nE 'user-scalable\|maximum-scale'`) |
| 1.4.10 Reflow (AA)                           | No horizontal scrolling at 320 CSS px for text: the projected content has a flat reading view                                       |
| 1.4.12 Text spacing (AA)                     | Text stays readable when line height and spacing are increased (no fixed heights that cut it)                                       |
| 1.3.4 Orientation (AA)                       | Never lock the orientation; the scene and its HTML work in portrait and landscape                                                   |

## 8. Time, motion, sound

| Criterion                               | Expected                                                                                                               |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 2.2.2 Pause, stop, hide (A)             | Spinning record, looping projection or ambient animation lasting more than 5 s: can be paused or stops                 |
| 2.3.1 Three flashes (A)                 | Never more than 3 flashes per second (projector start, light changes)                                                  |
| 2.3.3 Animation from interactions (AAA) | Required by the project rules: `prefers-reduced-motion` reduces or removes camera transitions and animations           |
| 1.4.2 Audio control (A)                 | No autoplay; sound only while a record spins; a mute control always reachable                                          |
| 1.2.1 Audio-only (A)                    | If a sound carries information (a recorded voice, an interview), a text transcript is provided; music alone needs none |
| 3.2.6 Consistent help (A, new in 2.2)   | If a help or contact link exists, it stays at the same place in every state                                            |
| 2.2.1 Timing adjustable (A)             | No time limit on reading the content; the projection does not go away on a timer                                       |
