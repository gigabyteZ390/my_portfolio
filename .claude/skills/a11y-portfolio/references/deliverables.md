# Accessibility deliverable templates

The three pieces of evidence go into `docs/accessibility/`, in English like the rest of the repository.

## Contents

1. [Audit report](#1-audit-report)
2. [Screen reader test protocol and report](#2-screen-reader-test-protocol-and-report)
3. [Accessibility statement](#3-accessibility-statement)

---

## 1. Audit report

File: `docs/accessibility/audit-<YYYY-MM-DD>.md`. The same format is used for an audit given in the conversation.

```markdown
# Accessibility audit: <scope> (<date>)

## Method

- Version audited: <commit or tag>, <URL or local environment>
- Static code review against WCAG 2.2 AA (criteria kept: see the a11y-portfolio skill)
- Automated tools: <axe x.y / Lighthouse x.y>, <browser, viewport>
- Out of scope for this report: <e.g. screen reader test, documented separately>

## Summary

<n> non-conformities, <b> of them blockers for the main path (browse the records, open one, play it, read its content, mute).
Lighthouse accessibility: <score>. (Reminder: an automated score is not conformance, and no tool sees inside the canvas.)

## Non-conformities

| #   | WCAG criterion | Surface | Where                    | Issue                                         | Fix                                      | Severity | Status      |
| --- | -------------- | ------- | ------------------------ | --------------------------------------------- | ---------------------------------------- | -------- | ----------- |
| 1   | 2.1.1 Keyboard | Scene   | `src/scene/Crate.tsx:42` | Records can only be opened by clicking a mesh | HTML button per record, same state store | Blocker  | Fixed (#57) |

## Criteria checked as conformant

<short list, with how each one was checked>

## To check by hand

<what the audit cannot settle>

## Before / after

| Tool            | Surface       | Before (<date>) | After (<date>) |
| --------------- | ------------- | --------------- | -------------- |
| axe: violations | Waiting page  | <n>             | <n>            |
| axe: violations | Record opened | <n>             | <n>            |
| Lighthouse      | Home          | <score>         | <score>        |
```

The "Status" column and the "Before / after" table show the fixes made. Update them as the fix PRs land instead of writing a new report.

## 2. Screen reader test protocol and report

File: `docs/accessibility/screen-reader-test.md`. Claude writes the protocol. The test is done by the developer with a real screen reader, and only they fill in the "Observed" and "Pass/Fail" columns.

```markdown
# Screen reader test: main path

## Conditions

- Date: … · Tester: …
- Device: … · OS: … · Browser: …
- Screen reader: NVDA / VoiceOver (macOS) / VoiceOver (iOS) / TalkBack · Product version: <commit or tag> · URL: …
- Reduced motion: on / off

## Key reminders

- NVDA (Windows): Tab / Shift+Tab = next or previous control; H = next heading; Insert+F7 = elements list; Enter = activate.
- VoiceOver (macOS, Cmd+F5): VO (Ctrl+Option) + arrows = next or previous item; VO+U = rotor (headings, links, controls); VO+Space = activate.
- VoiceOver (iOS) / TalkBack: swipe right or left = next or previous item; double tap = activate.

## Path

| #   | Step                              | Expected                                                                                     | Observed | Pass/Fail | Issue |
| --- | --------------------------------- | -------------------------------------------------------------------------------------------- | -------- | --------- | ----- |
| 1   | Open the site                     | Page title and language announced; no sound; the canvas is not announced as an unnamed image |          |           |       |
| 2   | Move through the page by headings | One `h1`, then one heading per divider                                                       |          |           |       |
| 3   | Browse the records of a divider   | Each record announced with its title and role; list size announced                           |          |           |       |
| 4   | Open a record                     | Sleeve summary announced; focus on its heading                                               |          |           |       |
| 5   | Play the record                   | "Now playing" announced; sound starts only now                                               |          |           |       |
| 6   | Read the projected content        | Headings, paragraphs, lists and links readable in order                                      |          |           |       |
| 7   | Mute, then unmute                 | Mute button reachable from here; its state announced                                         |          |           |       |
| 8   | Close the record                  | Focus back on the record that was opened; sound stopped                                      |          |           |       |
| 9   | Go to side B and back             | Destination announced; focus placed on its first element                                     |          |           |       |
| 10  | Switch language                   | Texts, names and page language change; focus kept                                            |          |           |       |

## Outcome

<what works, what blocks, issues opened>
```

Adapt steps 3 to 9 to what the scene actually offers at the time of the test.

## 3. Accessibility statement

File: `docs/accessibility/statement.md`. It gives the level reached, the known limits and the planned actions. The structure below follows the RGAA statement template, trimmed for a personal site.

```markdown
# Accessibility statement: <site name>

<Site name> aims to be accessible to WCAG 2.2 level AA (RGAA), including its 3D scene, through a complete HTML equivalent.

## Conformance status

<Not conformant | Partially conformant | Fully conformant> with WCAG 2.2 level AA.
<One sentence that justifies it: number of criteria checked, number of remaining non-conformities.>

## Test results

- Scope: waiting page, scene (side A and side B) and its HTML equivalent, opened records and their content, language switch, sound control
- Method: code review, <automated tools and versions>, <screen reader> test on <devices>
- Results: see `audit-<date>.md` and `screen-reader-test.md`

## Content that is not accessible

### Known non-conformities

- <criterion>: <description>, <workaround if any>

### Justified exceptions

- <criterion>: <why it cannot be met, and what is offered instead>

## Accessibility features

| Feature                                   | Where | Status |
| ----------------------------------------- | ----- | ------ |
| HTML equivalent of the scene              | …     | …      |
| Keyboard navigation through the records   | …     | …      |
| Reduced motion (`prefers-reduced-motion`) | …     | …      |
| Sound only on play, mute control          | …     | …      |
| French and English                        | …     | …      |

## Planned actions

- <fix>, <target date>

## About this statement

Written on <date> for version <tag>. Feedback: issues on the GitHub repository (label `accessibility`).
```

Only tick "Fully conformant" if every AA criterion was checked on every state of the site and no non-conformity remains. For a site built around a canvas, "Partially conformant" with clear limits is the credible level.
