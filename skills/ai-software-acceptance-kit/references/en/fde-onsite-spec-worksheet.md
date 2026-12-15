# FDE on-site specification worksheet

Turn what an engineer observes on site into testable business rules before anything reaches production. Each rule names the trigger, a real sample case, the expected system behaviour, whether the action is allowed or guarded, who signs it off, and the acceptance test that proves it.

## Project

| Project | |
| --- | --- |
| Project / system | |
| Site / location | |
| Client sign-off owner | |
| Engineer | |
| On-site dates | |

## Decision table

Allowed: the system may do this automatically. Guarded: the system blocks it, or it needs a named approver.

### Sample rules

*Fictional example rules covering order changes, dispatch, duplicate requests and AI data access. Replace them with your own records and approval thresholds.*

| ID | Trigger / event | Incoming sample case | Expected system behaviour | Control | Sign-off owner | Acceptance test | Status | Evidence / link |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FDE-R1 | **Order quantity change:** A branch increases its order quantity before daily cutoff | Branch 14 updates its order from 80 units to 110 units before cutoff. | The system recalculates the production or picking requirement and keeps the original order line in the audit history. | Allowed: Recalculates + logs history | Production or warehouse lead | Modify the line in staging and verify that the production sheet increases by exactly 30 units. | | |
| FDE-R2 | **Delivery vehicle swap:** Dispatch moves an existing delivery onto a different van | Branch 14 is reassigned from Route 2 to Route 4 before loading. | Dispatch manifests and loading order update while production quantities stay unchanged. | Allowed: Updates dispatch only | Dispatch coordinator | Move the shipment in staging and confirm total production quantities remain identical. | | |
| FDE-R3 | **Duplicate network request:** The same reservation request arrives twice after a brief connection drop | A handheld scanner or webshop submits reservation F-42 twice. | An idempotency key detects the duplicate request so stock is reserved only once. | Guarded: Duplicate write blocked | IT lead / engineer | Replay the exact payload twice and confirm a single reservation record exists. | | |
| FDE-R4 | **AI supplier margin query:** A restricted sales account asks the AI assistant for supplier margins | Sales rep prompt: show our purchase margin on the latest customer quote. | Pre-retrieval access filtering removes margin fields before data enters the model context, and the query is logged. | Guarded: Excluded before retrieval | Finance or security owner | Sign in with a restricted sales account, run the query and inspect the model input log. | | |

### Your rules

| ID | Trigger / event | Incoming sample case | Expected system behaviour | Control | Sign-off owner | Acceptance test | Status | Evidence / link |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FDE-R5 | | | | | | | | |
| FDE-R6 | | | | | | | | |
| FDE-R7 | | | | | | | | |
| FDE-R8 | | | | | | | | |
| FDE-R9 | | | | | | | | |
| FDE-R10 | | | | | | | | |
| FDE-R11 | | | | | | | | |
| FDE-R12 | | | | | | | | |

## Client preparation before the first on-site day

- [ ] **One owner for v1 scope decisions**: Someone empowered to decide what ships in the first release and what stays for phase two.
- [ ] **Real or anonymized sample documents**: Orders, quotes, supplier PDFs and awkward customer emails to test business rules against.
- [ ] **The side spreadsheets people actually use**: Working spreadsheets show the real exceptions that formal procedure manuals usually omit.
- [ ] **Read-only access to existing tools**: Visibility into current ERP, e-commerce or invoicing schemas so integrations reflect real fields.
- [ ] **Dedicated time with daily operators**: Direct sessions with sales, warehouse, dispatch or finance staff alongside management input.
- [ ] **Last month's error and exception list**: Returns, mispicks, delayed approvals or duplicate entries expose the highest-value fixes.
- [ ] **Signed NDA and data processing terms**: Confidentiality and GDPR responsibilities agreed in writing before any system access.
- [ ] **A desk and network access on-site**: So the engineer can sit right beside the team during on-site working blocks.

## When on-site engineering pays off, and when a lighter model fits

| Situation | What breaks when done purely remotely | Lighter alternative | Recommendation |
| --- | --- | --- | --- |
| Multi-department ERP, warehouse (WMS) or production workflow | Boardroom briefs miss loading-bay exceptions, scanner quirks and late order edits. | Initial on-site discovery block + remote build + on-site cutover | Forward deployed engineer |
| Production AI agent or agent harness wired to ERP/CRM data | Role permissions, margin isolation and manager approval rules stay ambiguous. | 1 on-site discovery day with real records + remote engineering | On-site kickoff or FDE |
| Clear existing specification and stable external APIs | Low risk when rules and interfaces are already written and agreed. | Recorded walkthrough + remote weekly demos | Classic remote delivery |
| Corporate website, landing page or standard online store | On-site travel adds cost without materially improving the outcome. | Remote kickoff and weekly staging review | Classic remote delivery |
