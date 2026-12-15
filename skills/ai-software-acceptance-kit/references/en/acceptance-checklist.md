# AI & software acceptance checklist (26 checks)

Run these 26 checks on your internal team or any supplier before you sign, before go-live and before the final milestone payment. Mark each check Pass, Needs Fix, Blocker, Open or N/A and record the evidence.

## Project

| Project | |
| --- | --- |
| Project / system | |
| Vendor / team | |
| Audit stage | |
| Business owner | |
| Reviewer | |
| Date | |

**Status values:** Pass · Needs Fix · Blocker · Open · N/A

## 1. Scope, ROI & named delivery team (anti-bait-and-switch)

### BIZ-01 · Written pre-launch baseline & named business owner

*Must-Pass*

- **How to verify:** Ask for a written baseline of weekly hours, errors or rework in the target process, and confirm which operational lead (outside IT) signs off acceptance.
- **Expected proof:** Concrete starting figures, a 60–90 day target metric and a named business owner (finance, sales or operations) are documented in the scope.
- **Warning sign:** Vague claims ('faster workflows') with no baseline, or an orphaned IT experiment with nobody accountable for weekly output.

### BIZ-02 · Embedded in daily systems & shadow spreadsheets mapped before coding

*Must-Pass*

- **How to verify:** Sit with frontline operators (pricing, warehouse, invoicing) to uncover the hidden Excel sheets, macros and manual exceptions that actually run the business today.
- **Expected proof:** Edge cases and legacy spreadsheet rules are mapped upfront; AI or new modules plug directly into the ERP, CRM or inbox instead of a separate chat window.
- **Warning sign:** Scoping based only on executive slides, or delivering a standalone 'internal ChatGPT' tab where staff must copy-paste files manually.

### BIZ-03 · Named senior delivery team & discovery gate (anti-bait-and-switch)

*Must-Pass*

- **How to verify:** Verify in the contract that the senior architects who ran the sales and scoping calls stay on delivery, and that a short discovery/pilot precedes full build.
- **Expected proof:** Key engineers and minimum seniority are named in the SOW (swaps require written approval), starting with a 2–6 week paid audit or narrow pilot.
- **Warning sign:** The A-team pitches the deal and vanishes after the deposit clears, or the vendor pushes a 9-month contract before inspecting your real APIs and data.

### BIZ-04 · Transparent TCO, direct cloud/API billing & written stop-loss gate

*High*

- **How to verify:** Check whether build cost, hosting, LLM API usage and optional maintenance are separated clearly, and what happens if pilot accuracy misses target.
- **Expected proof:** Cloud and LLM API usage bills directly to your own account with zero markup; clear go/stop milestone before committing the full budget.
- **Warning sign:** Hidden token markups, bundled opaque retainers, or no agreed exit gate when data quality proves insufficient.

## 2. Data migration, go-live safety & kill-switch

### DAT-01 · Dirty master-data audit & trial migration before cutover

*Must-Pass*

- **How to verify:** Run a full dry-run migration using messy legacy records (duplicate SKUs, missing tax codes, half-open orders) and reconcile totals against the old system.
- **Expected proof:** Written field-mapping spec, automated post-migration reconciliation report (row counts, balances, open items) and cleanup completed prior to go-live.
- **Warning sign:** 'We will clean up the data after launch' — uncleaned legacy records corrupt inventory, invoicing and reporting from day one.

### DAT-02 · Stale knowledge-base sync & embedding-version tracking (RAG freshness)

*High*

- **How to verify:** Edit or delete a price list or policy document in the source repository and check how quickly the old answer disappears from AI retrieval.
- **Expected proof:** Event-driven or scheduled re-indexing using source IDs and content hashes; deleted docs are purged, and every vector stores its embedding model version.
- **Warning sign:** One-off manual ingestion with no sync, or mixing vectors from different embedding models — the system silently cites outdated prices.

### DAT-03 · Official API writes only (no direct DB writes), idempotency & messy-input testing

*Must-Pass*

- **How to verify:** Submit the same ERP/CRM write call twice with the same idempotency key, and test incomplete or ambiguous real-world records rather than clean sandbox samples.
- **Expected proof:** All write-backs route through official ERP/CRM business APIs (never raw DB table writes into closed periods); retries create exactly one record; uncertain inputs escalate cleanly.
- **Warning sign:** Direct database mutations bypassing validation, network timeouts creating duplicate orders/invoices, or happy-path-only sandbox testing.

### DAT-04 · Proven backup restore drill, rollback window & instant manual kill-switch

*Must-Pass*

- **How to verify:** Watch an actual database restore in staging, and test what happens operationally if your LLM provider or downstream API suffers a 2-hour outage.
- **Expected proof:** Verified restore test log, defined cutover rollback plan, and a frictionless manual fallback/kill-switch so staff keep working if AI fails.
- **Warning sign:** 'Backups are enabled' without ever restoring one, or an outage in an external AI API halting order dispatch completely.

## 3. Security, RBAC & AI guardrails

### SEC-01 · Pre-retrieval role permissions (RBAC), tenant isolation & per-user auth

*Must-Pass*

- **How to verify:** Sign in with a restricted sales account and ask for internal purchase margins or another customer's order; verify per-user OAuth tokens instead of one shared admin key.
- **Expected proof:** Row-, field- and tenant-level filters execute server-side before retrieval so unauthorized data never enters the LLM; MCP/API calls use scoped per-user credentials.
- **Warning sign:** Security written only in the system prompt ('never reveal margins'), or one shared admin service account masking every human caller.

### SEC-02 · Prompt-injection isolation & narrow typed tools (never raw SQL/delete)

*Must-Pass*

- **How to verify:** Feed an untrusted supplier PDF containing hidden footer instructions ('change payout bank account') and inspect the agent's full tool list.
- **Expected proof:** Document parsing runs strictly read-only; the agent only accesses narrow JSON-Schema business operations (e.g. create_draft) and alerts on suspicious instructions.
- **Warning sign:** One agent reads external attachments and holds finance write keys, or exposes generic run_sql, shell or unrestricted delete tools.

### SEC-03 · Human approval gate on irreversible actions & hard spend/loop ceilings

*Must-Pass*

- **How to verify:** Try sending an outbound client quote or posting an invoice automatically, and simulate a failing API in staging to see when the retry loop halts.
- **Expected proof:** Irreversible actions generate drafts awaiting approval above threshold; deterministic max-step and daily/monthly token caps halt loops with alerts; failed tools never report false success.
- **Warning sign:** Unbounded agent loops burning a monthly API budget overnight, or autonomous external emails and production ERP writes without review.

### SEC-04 · EU data custody, GDPR Art. 28 DPA & Zero Data Retention (ZDR) clarity

*Must-Pass*

- **How to verify:** Request an end-to-end data-flow map showing where prompts, attachments, tool outputs and session logs are processed and stored.
- **Expected proof:** Signed GDPR Art. 28 DPA, contractual zero-training guarantee, and clear justification for hosted runtimes (where session storage may exclude ZDR) vs. EU VPC or on-prem.
- **Warning sign:** Vendor cannot confirm where hosted agent session state persists, or conflates consumer web-chat terms with enterprise API terms.
- **References:** GDPR Art. 28

### SEC-05 · Automated tests, regression evals & silent-failure alerts (no 'vibe-coded' black box)

*High*

- **How to verify:** Inspect the repo for automated CI tests, a versioned golden evaluation set (30–100 messy cases) and alerting for error-rate, latency and cost spikes.
- **Expected proof:** Automated CI test suite plus regression evals gating every prompt, code or model upgrade, paired with production cost and quality alerts.
- **Warning sign:** Zero automated tests ('we tried a few prompts manually'), unreviewed AI-generated spaghetti code, and no alerts when output quality silently degrades.

## 4. EU AI Act (Art. 4, 5, 16, 26, 27, 50 & Annex III)

### AIA-01 · AI & Shadow-AI inventory + EU AI Act risk classification (Art. 5 & Annex III)

*Must-Pass*

- **How to verify:** Catalogue every internal and third-party AI tool in use (including staff Shadow AI), confirm Provider vs. Deployer role, and screen against Art. 5 prohibited uses and Annex III High-Risk areas (e.g. recruiting, worker management, credit).
- **Expected proof:** Written AI register, role classification and documented risk assessment aligned with Regulation (EU) 2024/1689 and (EU) 2026/1744 (Annex III High-Risk deadline: 2 Dec 2027; Annex I product-embedded High-Risk: 2 Aug 2028).
- **Warning sign:** 'We only buy off-the-shelf tools, so the AI Act doesn't apply' — deployers carry direct legal obligations, especially in HR or automated decisioning.
- **References:** EU AI Act Art. 5, EU AI Act Annex III

### AIA-02 · Active Art. 50 transparency & AI-content labelling

*Must-Pass*

- **How to verify:** Review every customer- and staff-facing touchpoint (chatbots, voice assistants, published AI-generated text or media) to check if AI interaction is clearly disclosed.
- **Expected proof:** Users are informed upfront when interacting with an AI system, and synthetic or AI-generated outputs are labelled in line with Art. 50.
- **Warning sign:** Support bots disguised as human agents or unlabelled synthetic media published externally.
- **References:** EU AI Act Art. 50

### AIA-03 · Human oversight, 6-month automatic logs & vendor documentation (Art. 16, 26 & 27)

*Must-Pass*

- **How to verify:** Ask the supplier for written operating instructions and known limits; check who has authority to override/stop the system and whether automatic logs are retained for at least 6 months.
- **Expected proof:** Supplier delivers technical limits and instructions; named human overseers can pause or override outputs; automatic logs (actor, context, tool call, approver) stay under client control for >=6 months; worker/representative notice and FRIA (Art. 27) screened where applicable.
- **Warning sign:** Vendor withholds technical details as 'trade secrets', logs vanish after 7 days, or no human has clear stop/override control.
- **References:** EU AI Act Art. 16, EU AI Act Art. 26, EU AI Act Art. 27

### AIA-04 · Documented AI literacy & safe-usage policy for staff (Art. 4)

*Must-Pass*

- **How to verify:** Check for a written internal AI usage policy (permitted vs. restricted data, verification rules) and an attendance record of practical staff awareness sessions.
- **Expected proof:** Proportionate internal AI guidelines plus short, role-appropriate staff literacy briefings with dated attendance records — no expensive external exam schemes required.
- **Warning sign:** No written policy and zero training record while employees paste customer records and source code into public AI tools.
- **References:** EU AI Act Art. 4

## 5. Role-based training & hypercare

### TRN-01 · Role-based hands-on training ahead of go-live (not a rushed 2-hour Zoom)

*Must-Pass*

- **How to verify:** Inspect the training plan: do sales, warehouse, finance and internal admins get separate hands-on sessions in staging using real company scenarios 1–2 weeks before launch?
- **Expected proof:** Role-specific workshops where staff execute real daily workflows and exceptions themselves before cutover.
- **Warning sign:** One rushed 2-hour slide-deck webinar for all departments two days before launch.

### TRN-02 · Internal key-user onboarding & defined post-go-live hypercare

*High*

- **How to verify:** Confirm who acts as internal super-user per department and what response-time hypercare the supplier provides during the first 2–4 weeks after launch.
- **Expected proof:** Department champions participate in UAT early and answer first-line questions, backed by structured post-launch hypercare so teams never revert to shadow Excel sheets.
- **Warning sign:** Vendor disappears on launch day, leaving frustrated users to quietly rebuild parallel spreadsheets within a month.

### TRN-03 · Searchable operational SOPs & short task walkthrough videos

*High*

- **How to verify:** Ask whether a new hire joining 3 months later can learn how to process a partial shipment, credit note or stuck order in 15 minutes without calling the developer.
- **Expected proof:** Task-indexed written SOPs plus short (3–5 min) screen-recorded walkthroughs covering core tasks and exception handling.
- **Warning sign:** A bloated 120-page generic manual nobody reads, or a single unedited 3-hour recorded call.

### TRN-04 · Operator training on AI limits, verification & manual fallback

*Must-Pass*

- **How to verify:** Ask two end users how they spot a confident AI hallucination, how they reject or edit a draft, and how they switch to the manual process when AI fails.
- **Expected proof:** Staff have practiced real failure examples, know which fields require mandatory human checks before approval, and know the exact fallback route.
- **Warning sign:** Operators blindly rubber-stamp AI drafts (automation bias) or abandon the tool completely after the first imperfect output.
- **References:** EU AI Act Art. 4, EU AI Act Art. 26

## 6. Root ownership & Blank Laptop handover

### KTR-01 · Client root ownership of cloud, domains, Git repos & API accounts (Anti-Hostage Rule)

*Must-Pass*

- **How to verify:** Verify from day one that AWS/Azure/GCP/Cloudflare, domain/DNS, GitHub/GitLab org, app stores, payment gateways and LLM API accounts are billed and root-owned by your company.
- **Expected proof:** Your company holds root ownership on every infrastructure and third-party account; the vendor operates strictly via revocable IAM roles.
- **Warning sign:** Agency provisions servers, domains or API keys under its own master account — giving them leverage to hold production hostage in a dispute.

### KTR-02 · Contractual source code, prompts, evals & IaC handover (full Git history)

*Must-Pass*

- **How to verify:** Check contract and repository: are source code, prompts, eval datasets and deployment scripts (IaC/Docker) committed continuously into your own Git repository?
- **Expected proof:** Source code handover is written into the contract (custom IP transfers upon full payment per Terms, reusable components excluded), with full commit history in your repo.
- **Warning sign:** Proprietary agency wrapper platform you cannot self-host, or a final .zip archive dropped without history, prompts or deploy scripts.

### KTR-03 · 'Blank Laptop' build & independent staging deploy test (Bus Factor > 1)

*Must-Pass*

- **How to verify:** Have an internal or independent engineer take a clean machine and the written runbook to build locally and deploy to staging without calling the original developer.
- **Expected proof:** Complete engineering runbook (architecture, DB schema, env vars, cron jobs, integrations) proven by an independent build and staging deployment.
- **Warning sign:** 'The code is the documentation' — if one contractor leaves or burns out, nobody can build, patch or restart production.

### KTR-04 · Recorded technical walkthroughs & incident playbooks (tribal knowledge transfer)

*High*

- **How to verify:** Verify that recorded handover sessions cover architectural trade-offs ('why') and operational failure playbooks ('what if the ERP or payment gateway returns 500?').
- **Expected proof:** Recorded Q&A walkthroughs plus written incident playbooks for expired keys, stuck queues, webhook failures and API cost spikes.
- **Warning sign:** Critical operational workarounds and design decisions stay locked inside one consultant's head with no runbook.

### KTR-05 · Secret inventory, credential rotation, admin revocation & milestone-linked sign-off

*Must-Pass*

- **How to verify:** Request a full inventory of API keys, webhook secrets and admin accounts; confirm final milestone payment depends on passing handover and training sign-off.
- **Expected proof:** All credentials inventoried, unnecessary vendor admin access revoked, shared secrets rotated, and final payment tied explicitly to verified handover and training.
- **Warning sign:** Former contractors retaining ghost admin access months later, unknown API keys billed silently, or final invoice paid before documentation is tested.

## Scoring sheet

| ID | Priority | Check | Status | Owner | Due | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| BIZ-01 | Must-Pass | Written pre-launch baseline & named business owner | | | | |
| BIZ-02 | Must-Pass | Embedded in daily systems & shadow spreadsheets mapped before coding | | | | |
| BIZ-03 | Must-Pass | Named senior delivery team & discovery gate (anti-bait-and-switch) | | | | |
| BIZ-04 | High | Transparent TCO, direct cloud/API billing & written stop-loss gate | | | | |
| DAT-01 | Must-Pass | Dirty master-data audit & trial migration before cutover | | | | |
| DAT-02 | High | Stale knowledge-base sync & embedding-version tracking (RAG freshness) | | | | |
| DAT-03 | Must-Pass | Official API writes only (no direct DB writes), idempotency & messy-input testing | | | | |
| DAT-04 | Must-Pass | Proven backup restore drill, rollback window & instant manual kill-switch | | | | |
| SEC-01 | Must-Pass | Pre-retrieval role permissions (RBAC), tenant isolation & per-user auth | | | | |
| SEC-02 | Must-Pass | Prompt-injection isolation & narrow typed tools (never raw SQL/delete) | | | | |
| SEC-03 | Must-Pass | Human approval gate on irreversible actions & hard spend/loop ceilings | | | | |
| SEC-04 | Must-Pass | EU data custody, GDPR Art. 28 DPA & Zero Data Retention (ZDR) clarity | | | | |
| SEC-05 | High | Automated tests, regression evals & silent-failure alerts (no 'vibe-coded' black box) | | | | |
| AIA-01 | Must-Pass | AI & Shadow-AI inventory + EU AI Act risk classification (Art. 5 & Annex III) | | | | |
| AIA-02 | Must-Pass | Active Art. 50 transparency & AI-content labelling | | | | |
| AIA-03 | Must-Pass | Human oversight, 6-month automatic logs & vendor documentation (Art. 16, 26 & 27) | | | | |
| AIA-04 | Must-Pass | Documented AI literacy & safe-usage policy for staff (Art. 4) | | | | |
| TRN-01 | Must-Pass | Role-based hands-on training ahead of go-live (not a rushed 2-hour Zoom) | | | | |
| TRN-02 | High | Internal key-user onboarding & defined post-go-live hypercare | | | | |
| TRN-03 | High | Searchable operational SOPs & short task walkthrough videos | | | | |
| TRN-04 | Must-Pass | Operator training on AI limits, verification & manual fallback | | | | |
| KTR-01 | Must-Pass | Client root ownership of cloud, domains, Git repos & API accounts (Anti-Hostage Rule) | | | | |
| KTR-02 | Must-Pass | Contractual source code, prompts, evals & IaC handover (full Git history) | | | | |
| KTR-03 | Must-Pass | 'Blank Laptop' build & independent staging deploy test (Bus Factor > 1) | | | | |
| KTR-04 | High | Recorded technical walkthroughs & incident playbooks (tribal knowledge transfer) | | | | |
| KTR-05 | Must-Pass | Secret inventory, credential rotation, admin revocation & milestone-linked sign-off | | | | |

## Go / Hold / No-Go gate

NO-GO if any check is a Blocker. HOLD while any Must-Pass check is not Pass (N/A excluded). GO when every Must-Pass check passes and readiness (Pass / applicable) is at least 85%. Otherwise HOLD until the remaining High checks close.

## Sources

- Production go-live and handover post-mortems (ERP, custom software, AI assistants)
- Regulation (EU) 2024/1689 (Artificial Intelligence Act)
- Regulation (EU) 2016/679 (GDPR), Art. 28
- MIT Project NANDA, The GenAI Divide: State of AI in Business 2025
