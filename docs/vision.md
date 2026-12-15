# Product vision

What this site is, how it should feel, and how a visitor moves through it. Read
this before working on anything visible. The plan to get there is in
[roadmap.md](roadmap.md); the decisions taken along the way are in
[decisions.md](decisions.md) and [adr/](adr/README.md).

**Nothing here is final.** The owner refines the idea as the site takes shape:
features get added, changed or dropped. Write code that is easy to change or
remove, and do not build anything ahead of what is asked.

## Purpose

- **Audience: recruiters.** The owner is a student looking for an internship.
- **Intent.** A visitor should leave thinking "this is original, and well
  made". The site is also a project the owner builds for the fun of it: an
  original idea, carefully executed, beats a safe and plain page.
- **Why vinyl.** Everyone knows a record and how to play one, using one is
  effortless, and it has a lot of charm.

## The two rooms

### Side A: the studio

The professional side. A **white acoustic room**: sober, natural, warm, no
frills. The covers of the records are the main touch of colour.

In the room:

- a **table with a turntable**, the centre of the scene;
- a **record crate**, like at a record shop, with **dividers** per category.
  One record is one item: a project, an experience, a course…
- a **projector** hanging from the ceiling, facing the wall opposite the
  turntable;
- a **door** behind the visitor, leading to side B.

### Side B: the listening room

The personal side, **separate** from side A and just for fun: the music the
owner likes. It sits **behind the door**; the camera turns 180° to go there.
It is **livelier** than the studio, with references on the walls the owner
will choose, and it uses the **same turntable system**.

## A visit

1. **Arrival.** The camera shows the whole studio, then moves in towards the
   turntable. Silence.
2. **Hover a record** in the crate: it slides out.
3. **Click it**: the sleeve comes to face the visitor. The **front** is the
   cover; the **back** gives the summary of the content. The record can be put
   back.
4. **Put it on the turntable**: the tone arm drops, the record spins, its
   sound starts.
5. **The projector** lights up and shows the full content on the opposite
   wall, and the camera moves close to it.
6. **Go back**: take the record off, return to the crate.

## Principles

### Camera

- **Always guided**, never free movement (no game-like controls): not
  everyone is at ease with them.
- **Every action has its camera transition.**

### Objects

- **Simple, sober and recognisable at first glance.** Built from simple shapes
  in code, or light assets under a free licence (CC0 preferred). No detailed
  modelling, no decorative detail nobody asked for.

### Sound

- **Sound plays only while a record spins.** Nothing on arrival, never
  autoplay.
- Side A uses **simple royalty-free music** (classical music, soft loops). Any
  sound file can be linked to any record by editing that record's content only.
- A **mute control** is always reachable.
- Side B plays music the owner likes: copyrighted tracks are never hosted in
  the repository (embeds or official previews, to be decided with side B).

### Projected content

- What looks projected on the wall is **real HTML**, styled to look projected,
  and the camera comes close enough for it to fill the screen. It stays sharp,
  scrollable, clickable and readable by screen readers.
- The layout depends on the content: **static** for an experience (text is
  enough), **interactive** for a project (scrolling text, links such as GitHub).

### Content

- **Content is separate from the scene.** Each record is a content folder:
  metadata (divider, sound file, kind of projection…), `fr.md` and `en.md`.
  Adding, removing or moving a record, or changing its sound, only touches its
  content. The 3D code holds no content text and no special case for a record.
- **The sleeve carries the summary** of the full content.
- **Nothing is invented about the owner.** Until the owner provides a text,
  use placeholders clearly marked as such.

### Languages

- The site is in **French and English**. Every displayed text comes from the
  typed interface dictionary or from a record's `fr.md` / `en.md`
  ([i18n guide](i18n.md)).

### Accessibility

- **WCAG 2.2 AA** from the first line of code (skill `a11y-portfolio`). A
  screen reader sees nothing in a canvas: every piece of information and every
  action has an HTML equivalent. Records can be browsed and opened with the
  keyboard. `prefers-reduced-motion` reduces or removes camera transitions and
  animations.

### AI usage

- The site does **not** talk about AI. AI usage is declared in the README
  ("AI usage"), as the IONIS charter asks. No AI attribution line in commits or
  pull requests.
- Division of work: AI writes the code; the owner designs the architecture,
  decides, reviews, verifies, pushes back and redirects.

## Hosting

Static site, served from the owner's NAS (TrueNAS SCALE, behind Cloudflare).
The deployment reuses the owner's EpiAirConsole approach without its mirror:
an nginx image published to GHCR, pulled by Watchtower on the NAS, and a CI job
that checks the version online. The domain is not bought yet.

## Decided and open

| Topic                       | Status                                                                                                                    |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Concept, two rooms, door    | Decided                                                                                                                   |
| Guided camera               | Decided                                                                                                                   |
| Projection as HTML          | Decided                                                                                                                   |
| Crate with dividers         | Decided; the **list of dividers** is open (candidates from the owner's CV: projects, experience, education, student life) |
| Covers (side A)             | Open: simple, probably one shared visual identity, like records from the same label                                       |
| Projection layouts          | Open beyond "static" and "interactive"; decided per kind of content when the projection is built                          |
| Side B references and music | Open; how tracks are played (embeds, previews) is decided with side B                                                     |
| Domain name                 | Open; to buy before the deployment mission                                                                                |
| Content texts               | Written by the owner, with AI help for polished project presentations                                                     |
