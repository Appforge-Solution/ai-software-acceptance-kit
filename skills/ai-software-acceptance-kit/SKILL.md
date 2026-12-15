---
name: ai-software-acceptance-kit
description: Run a structured 26-point acceptance audit (scope, data migration, security and AI guardrails, EU AI Act, training, handover) on a software, ERP or AI project and return a Go / Hold / No-Go verdict with evidence, or draft a Forward Deployed Engineer (FDE) on-site specification with a decision table and access agreement. Use when asked to accept, audit, sign off, hand over or evaluate a vendor's software or AI system, check EU AI Act readiness, or prepare on-site engineering. Works in English, Hungarian and German.
---

# AI & software acceptance audit

Two jobs, one skill:

1. **Acceptance audit**: score a project against the 26 checks and give a Go / Hold / No-Go verdict.
2. **FDE on-site specification**: turn on-site observations into a decision table of testable rules, plus an access and handover agreement.

Reference material is bundled in `references/`:

| File | Use it for |
| --- | --- |
| `references/{en,hu,de}/acceptance-checklist.md` | The 26 checks: how to verify, expected proof, warning sign |
| `references/{en,hu,de}/fde-onsite-spec-worksheet.md` | Decision table template with 4 sample rules, client preparation list, fit matrix |
| `references/{en,hu,de}/site-access-agreement.md` | Access, repository ownership and offboarding terms |

Pick the language the user writes in (`en`, `hu` or `de`). Default to `en`.

## Acceptance audit

### 1. Scope the audit

Establish, from the conversation or by asking once:

- the system under review and who built it (internal team or vendor)
- the stage: pre-contract, discovery/pilot, pre-go-live, or handover sign-off
- which material you can inspect: the repository you are running in, contracts/SOW, docs, dashboards

Do not ask about things you can find in the repository yourself.

### 2. Read the checklist

Open `references/<lang>/acceptance-checklist.md` and work through every check, `BIZ-01` to `KTR-05`, in order. Never skip one silently.

### 3. Collect evidence

For each check, look for evidence before you judge. In a code repository, these are good places to look:

| Check | What to inspect in the repository |
| --- | --- |
| DAT-01 | Migration scripts, mapping docs, reconciliation reports |
| DAT-02 | Re-indexing jobs, content hashes, embedding model version stored with vectors |
| DAT-03 | Writes go through official APIs; idempotency keys on create/update endpoints; tests with malformed input |
| DAT-04 | Backup and restore scripts or runbooks, feature flags or a kill switch, rollback steps |
| SEC-01 | Authorization enforced in code before retrieval (middleware, row-level security, per-user tokens); no shared admin keys |
| SEC-02 | Tool definitions are narrow and typed; no raw SQL, shell or delete tools exposed to a model; untrusted input kept out of instructions |
| SEC-03 | Human approval before irreversible actions; spend, token and loop limits in config |
| SEC-04 | Hosting and model provider regions, data retention settings, DPA references |
| SEC-05 | CI workflow, unit and regression tests, eval sets, alerting on failures |
| AIA-02 | UI or message text that tells users they are dealing with AI; labels on generated content |
| AIA-03 | Audit log fields and retention period (at least 6 months), override/stop controls |
| KTR-01 | Who owns cloud, domain, repository and API accounts (look for vendor-owned IDs in config) |
| KTR-02 | Full git history present; prompts, evals and infrastructure-as-code committed |
| KTR-03 | README setup steps work from a clean clone: install, build, run tests |
| KTR-05 | No secrets committed (`.env` ignored, `.env.example` present); a secrets inventory |

You may run read-only commands (listing files, reading configs, running the test suite or build) to gather evidence. Do not change code, rotate credentials or contact anyone as part of the audit.

Checks about people, contracts or training (most of `BIZ-*`, `AIA-01`, `AIA-04`, `TRN-*`, `KTR-04`) usually need evidence the user holds. Ask for it, or mark the check `Open` and write the exact question to ask the vendor.

### 4. Score every check

Use exactly one status per check:

| Status | Meaning |
| --- | --- |
| Pass | The expected proof exists and you saw it, or the user showed it |
| Needs Fix | Partly in place; name the gap |
| Blocker | The warning sign is present, or a Must-Pass gap that makes go-live unsafe |
| Open | Not verified yet; give the question or test that would settle it |
| N/A | Genuinely does not apply (for example AI Act checks for a system with no AI); say why |

Never mark `Pass` without evidence. When in doubt, `Open`.

### 5. Apply the gate

Same rule as the Excel workbook:

1. Any `Blocker` → **NO-GO**
2. Otherwise, any Must-Pass check not `Pass` (N/A excluded) → **HOLD**
3. Otherwise, readiness = Pass ÷ applicable checks (N/A excluded). Readiness ≥ 85% → **GO**
4. Otherwise → **HOLD** until the remaining High checks close

### 6. Report

Return the report in this shape, in the user's language:

```markdown
## Verdict: <GO | HOLD | NO-GO>

Readiness <x>% (<pass> of <applicable> applicable) · Must-Pass open: <n> · Blockers: <n>

### Blockers and open Must-Pass checks
| ID | Check | Status | Finding | Next step |

### All checks
| ID | Priority | Status | Evidence or gap |

### Questions for the vendor
1. ...
```

Cite file paths, commands and their output as evidence. Keep findings factual. If the user wants a spreadsheet, point them to the workbook (`npm run build:workbooks` in the kit repository) and emit the **exact localized status strings** for column H of the Checklist sheet (matching `data/acceptance-checklist.json`):
- **EN:** `Pass`, `Needs Fix`, `Blocker`, `Open`, `N/A`
- **HU:** `Megfelelt`, `Javítandó`, `Blokkoló`, `Nyitott`, `Nem releváns`
- **DE:** `Bestanden`, `Nachbessern`, `Blocker`, `Offen`, `N/A`

## FDE on-site specification

1. Open `references/<lang>/fde-onsite-spec-worksheet.md`.
2. Confirm the client preparation items are in place. Flag missing ones before planning on-site days.
3. For each workflow the user describes, write one decision-table row:
   - **Trigger**: the event in business language
   - **Incoming sample case**: a concrete, realistic example with numbers
   - **Expected system behaviour**: what the system does, including what it must not change
   - **Control**: `Allowed` (may run automatically) or `Guarded` (blocked, or needs a named approver)
   - **Sign-off owner**: a role, not a person's name
   - **Acceptance test**: a reproducible test in staging with a measurable result
4. Mark anything touching money, permissions, deletion or personal data as `Guarded` unless the user explicitly decides otherwise.
5. Use the fit matrix to say whether on-site time is worth it, or whether remote delivery fits better.
6. Fill `references/<lang>/site-access-agreement.md` with the user's details and list any clause they have not confirmed.

Present the decision table as a Markdown table using the worksheet's column names. The four sample rules (`FDE-R1` to `FDE-R4`) are fictional; do not present them as the user's rules.

## Boundaries

- This is a practical checklist, not legal advice. For EU AI Act classification of high-risk or prohibited uses, recommend review by qualified counsel.
- Do not invent evidence, vendor statements or test results.
