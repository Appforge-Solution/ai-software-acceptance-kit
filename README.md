# AI & Software Acceptance Kit — 26-Point Audit Checklist & Excel Handover Scorecard

[![CI](https://github.com/Appforge-Solution/ai-software-acceptance-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/Appforge-Solution/ai-software-acceptance-kit/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A vendor-neutral **26-point acceptance checklist**, **Excel handover scorecard** (with live Go / Hold / No-Go gate formulas), and **Forward Deployed Engineer (FDE)** on-site specification kit for accepting AI, ERP and custom software projects in **English, Hungarian and German** (see [llms.txt](llms.txt)):

- **26 acceptance checks** across six areas, each with how to verify it, the proof to expect and the warning sign to watch for
- **Excel workbooks** with live Go / Hold / No-Go gate formulas, a weighted vendor scorecard and a handover and EU AI Act Art. 4 training log
- **Forward Deployed Engineer (FDE) on-site specification kit**: decision-table template, client preparation list and a site and repository access agreement
- **Agent Skill** so Claude Code, Codex and other coding agents can run the audit on a real project

Interactive versions:

- AI & software verification checklist: [English](https://appforge.hu/en/ai-software-verification-checklist/) · [Magyar](https://appforge.hu/ai-es-szoftver-ellenorzolista/) · [Deutsch](https://appforge.hu/de/ki-software-pruefliste/)
- Forward deployed engineer: [English](https://appforge.hu/en/forward-deployed-engineer/) · [Magyar](https://appforge.hu/forward-deployed-engineer/) · [Deutsch](https://appforge.hu/de/forward-deployed-engineer/)

## The 26 checks

| Area | Checks | What it catches |
| --- | --- | --- |
| 1. Scope, ROI & named delivery team | BIZ-01 to BIZ-04 | No baseline, hidden spreadsheet logic, senior team swapped for juniors after signing, hidden token markups |
| 2. Data migration, go-live safety & kill-switch | DAT-01 to DAT-04 | Dirty master data, stale RAG indexes, direct database writes, no tested restore or manual fallback |
| 3. Security, RBAC & AI guardrails | SEC-01 to SEC-05 | Permissions enforced only in prompts, prompt injection, unbounded spend, unclear data custody, no tests |
| 4. EU AI Act (Art. 4, 5, 16, 26, 27, 50 & Annex III) | AIA-01 to AIA-04 | No AI inventory or risk class, missing transparency labels, no oversight or logs, no AI literacy record |
| 5. Role-based training & hypercare | TRN-01 to TRN-04 | A two-hour Zoom instead of training, no key users, no SOPs, operators who cannot spot AI errors |
| 6. Root ownership & Blank Laptop handover | KTR-01 to KTR-05 | Vendor-owned cloud and domains, no source or prompts handed over, nobody else can build it, live vendor admin access |

20 checks are **Must-Pass** gates; 6 are **High** priority.

**Gate rule** (the same in the workbook, the templates and the skill):

1. Any check marked Blocker → **NO-GO**
2. Any Must-Pass check not yet Pass (N/A excluded) → **HOLD**
3. Readiness (Pass ÷ applicable checks) ≥ 85% → **GO**
4. Otherwise → **HOLD** until the remaining High checks close

## Use it

### Markdown templates

Copy what you need from [`templates/`](templates):

| File | en | hu | de |
| --- | --- | --- | --- |
| Acceptance checklist | [en](templates/en/acceptance-checklist.md) | [hu](templates/hu/acceptance-checklist.md) | [de](templates/de/acceptance-checklist.md) |
| FDE on-site spec worksheet | [en](templates/en/fde-onsite-spec-worksheet.md) | [hu](templates/hu/fde-onsite-spec-worksheet.md) | [de](templates/de/fde-onsite-spec-worksheet.md) |
| Site & repository access agreement | [en](templates/en/site-access-agreement.md) | [hu](templates/hu/site-access-agreement.md) | [de](templates/de/site-access-agreement.md) |

### Excel workbooks

```bash
npm install
npm run build:workbooks
```

Writes `dist/ai-software-acceptance-en.xlsx`, `-hu.xlsx` and `-de.xlsx` (also attached to every CI run as an artifact). Each has five sheets:

| Sheet | Contents |
| --- | --- |
| Summary | Project details, readiness by area, Must-Pass and blocker counts, the Go / Hold / No-Go verdict |
| Checklist | The 26 checks with a status dropdown, owner, target date and evidence link |
| Vendor Scorecard | 10 weighted criteria, three bidders scored 1–5; partially rated bids are scaled to the criteria scored |
| Handover & Training | 10 critical accounts and deliverables to transfer, plus a role-based training register as EU AI Act Art. 4 evidence |
| FDE Spec | Decision table with four sample rules and twelve blank rows, access agreement and preparation checklist |

Rows marked N/A drop out of every denominator. Blue-tinted cells are the ones to edit. The files use plain typography, no images or macros, and open in Excel, LibreOffice and Google Sheets.

### Agent Skill

Install into Claude Code, Codex, Cursor or any agent that supports the [Agent Skills](https://skills.sh) format:

```bash
npx skills add Appforge-Solution/ai-software-acceptance-kit
```

Then ask, for example:

- "Run an acceptance audit on this repository before we sign off the vendor's final milestone."
- "Csináld meg a 26 pontos átvételi ellenőrzést erre a projektre."
- "Erstelle eine FDE-Entscheidungstabelle für unseren Lager-Workflow."

The skill reads the bundled checklist, inspects the repository for evidence (tests, CI, idempotency, secrets, setup steps), asks for what only people can prove, scores every check and returns the verdict with a table of findings. See [`skills/ai-software-acceptance-kit/SKILL.md`](skills/ai-software-acceptance-kit/SKILL.md).

### Structured data

| File | Schema |
| --- | --- |
| [`data/acceptance-checklist.json`](data/acceptance-checklist.json) | [`schemas/acceptance-checklist.schema.json`](schemas/acceptance-checklist.schema.json) |
| [`data/fde-decision-table.json`](data/fde-decision-table.json) | [`schemas/fde-decision-table.schema.json`](schemas/fde-decision-table.schema.json) |
| [`data/workbook-labels.json`](data/workbook-labels.json) | Workbook text: sheet names, scorecard criteria, handover assets, training tracks |

Every text field is an `{ "en", "hu", "de" }` object. Use the JSON to build your own UI, ticket templates or procurement forms.

## Contributing

Edit `data/*.json`, then:

```bash
npm run build      # regenerates templates/, the skill references and dist/
npm test           # schemas, completeness in all three languages, workbook formulas, skill frontmatter
```

CI fails if `templates/` or `skills/` are out of date with `data/`. Translations must cover all three languages.

## Sources

- Production go-live and handover post-mortems from ERP, custom software and AI assistant projects
- Regulation (EU) 2024/1689 (Artificial Intelligence Act)
- Regulation (EU) 2016/679 (GDPR), Art. 28
- MIT Project NANDA, *The GenAI Divide: State of AI in Business 2025*

This kit is practical guidance, not legal advice.

## License

[MIT](LICENSE)

---

<sub>Maintained by [AppForge Solution Kft.](https://appforge.hu) — custom enterprise ERP, Forward Deployed Engineering, and production AI delivery in Budapest & the EU.</sub>
