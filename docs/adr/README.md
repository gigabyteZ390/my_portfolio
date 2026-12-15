# Architecture decision records (ADR)

An ADR records one architecture decision: its context, the options that were
considered, the choice that was made and its consequences. It explains **why**
the project is built the way it is, so a later contributor (human or agent) can
build on a decision instead of reopening it.

## Index

| No.                               | Title             | Status   | Date       |
| --------------------------------- | ----------------- | -------- | ---------- |
| [0001](0001-tech-stack.md)        | Tech stack        | Accepted | 2026-12-15 |
| [0002](0002-animation-library.md) | Animation library | Proposed | 2026-12-15 |

## Conventions

- **One ADR, one decision.** ADR 0001 is the exception: it groups the choices
  made when the repository was created. A later change to one of them gets its
  own ADR.
- **Numbering**: four digits, in order of creation. File name:
  `NNNN-short-title-in-kebab-case.md`.
- **Status**: `Proposed`, then `Accepted` or `Rejected`. A decision that no
  longer applies becomes `Deprecated`; one replaced by a newer ADR becomes
  `Superseded by NNNN`.
- **An accepted ADR is not rewritten.** To change a decision, write a new ADR
  that supersedes it, then update the old one's status and this index. Fixing a
  typo or a dead link is fine.
- **Same pull request**: an ADR is added in the pull request that makes the
  change it justifies, or before it.
- **Facts only**: state what the code, the documentation of each option and the
  project's needs support. No invented benchmarks or figures. Link the official
  documentation of each option.
- **Language**: English, like all of the repository.

## Add an ADR

1. Take the next free number in the index above.
2. Copy the template below into `docs/adr/NNNN-short-title.md` and fill it in.
3. Add a row to the index table.
4. If it replaces an earlier ADR, set that ADR's status to `Superseded by NNNN`
   and update its row in the index.
5. Run `pnpm format`.

## Template

```markdown
# NNNN. Decision title

- Status: Proposed
- Date: YYYY-MM-DD
- Deciders: …
- Issue: #…

## Context

The problem to solve, the constraints (product, technical, people, time) and
what makes the decision necessary now.

## Options considered

### Option A: …

- Pros: …
- Cons: …

### Option B: …

- Pros: …
- Cons: …

## Decision

The chosen option, and why it wins over the others.

## Consequences

- Positive: …
- Negative or risks, and how they are limited: …
- What this decision requires next (other ADRs, issues, documentation).
```
