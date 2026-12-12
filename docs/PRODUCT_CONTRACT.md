# MoonDesk product contract

Class: application
Form: desktop operator and pack-application host

Maturity: local single-user alpha

Last reviewed: 2026-08-26

## Outcome

MoonDesk is the human control surface for MoonSuite: it opens workspaces,
reviews evidence, operates MoonWiki and MoonCode, hosts pack applications and
presents MoonFind-authored cross-product work for selection and inspection.

## Users and jobs

The saved creator CSV-task surface also supports an operator-entered output
notebook: exact captured task/briefs, repeated observations, visible input drift,
and JSON/CSV/Markdown output. This source-level workflow does not verify
completion or change creator/Book authority. See
[creator task results](CREATOR_TASK_RESULTS.md) for its current bounded tests and
remaining compiled/native/browser/provider qualification gates.

An observed task can also open a [creator refinement](CREATOR_TASK_REFINEMENT.md):
write a concrete correction in the ordinary purpose, create an independent
variant, and prepare the same captured task/file snapshot through the existing
guarded chat path. Send and Save remain explicit, retry does not prove improvement
or accept Book learning. The original creator and observation are preserved.

- Operators browse books, files, tasks, artifacts and reviews.
- People approve, reject, steer and cancel agent work.
- Pack applications expose domain workflows without entering MoonDesk source.
- The composition canvas renders exact, catalog-compatible capabilities from a
  published Work graph.

## Ownership

MoonDesk owns desktop navigation, workspace projection, review interaction,
application hosting, local service lifecycle presentation, and composition UX.
It does not own discovery intent, agent reasoning, provider policy,
orchestration state, book truth, or pack domain rules.

The surrounding ownership is explicit:

- MoonFind owns discovery and desired-capability graph intent.
- MoonFlow owns validation, scheduling, execution, reconciliation, and restart
  recovery.
- MoonGate owns exact capability and authority resolution.
- MoonClaw is the sole agent runtime, MoonCode is one of its roles/profiles.
- MoonBook owns MoonWiki functionality, durable book truth, and Bookkeeper.
- MoonTown owns civic coordination and reviewable cross-book synthesis.

## Capability status

| Capability | Status |
| --- | --- |
| MoonBook/MoonClaw workspace inspection | available locally |
| MoonWiki and MoonCode operator modes | available locally |
| Pack discovery and same-origin application hosting | available |
| Review, authority and artifact surfaces | available |
| Composition canvas | available locally for published Work graphs; unsupported or unvalidated nodes remain unavailable |
| Catalog-backed conformant MoonFlow import | available locally when a valid catalog and configured MoonFlow runtime are present |
| Current-draft JSON value exploration | source implemented with focused Node coverage: exact nested-value selection/download; packaged UI rebuild and browser qualification remain separate |
| Structured JSON version comparison | source implemented with focused Node/DOM-adapter coverage: pasted-reference vs current-draft differences, exact location selection and complete report download; packaged build and browser/native qualification remain separate |
| Reviewed current-draft JSON value replacement | source implemented with focused Node/DOM-adapter coverage: exact pointer, before/after preview, one ordinary draft input event; compiled history/save and browser qualification remain separate |
| Current-draft Markdown link maintenance | source implemented with focused Node/DOM-adapter coverage: bounded inline link/image inventory, exact selection and reviewed destination replacement; packaged UI rebuild, browser/native and actual Save/Undo qualification remain separate |
| Direct code editing | available locally, including save, reload, diff and conflict preservation |
| Direct DOCX/XLSX/PPTX editing | available locally for the supported fidelity contract |
| Universal Find & Add | available across files, code, book knowledge, tasks, runs, reviews and artifacts; importing remains explicit |
| Meaning, structure and issue search | available as distinct bounded Find & Add providers with visible match explanations |
| Selection-to-MoonClaw | available for anchored DOCX text, XLSX cells and PPTX objects; quick actions remain routed to the general agent |
| Document conversations | server-owned, document-bound, resumable, renameable and archivable with browser-local offline recovery only |
| Editable follow-up queue | available while MoonClaw is busy, preserving independent turns with edit, delete, reorder and send-now controls |
| Typed sources and artifacts | available through explicit stream fragments and exact Office location navigation; hidden reasoning remains excluded |
| Preferences and glossary | available at global or workspace scope with inspect, edit-by-replace, disable, enable and forget controls |
| Anchored review discussions | available for document selections with assignment, reply, resolve and baseline-staleness detection |
| MoonCode fork-and-compare | available with two durable branch identities, one shared baseline digest, server-owned comparison restoration, a typed MoonGate evaluation candidate and an explicit MoonFort promotion boundary |
| Document review map and evidence lane | available for actionable warnings, proposed Office changes, review items and visible workspace/web references |
| Office history and compare | available for bounded on-device saved/proposed snapshots with Content, Formatting, Formula and Layout filters |
| Check packs | available as user-facing quality, spreadsheet, citation and presentation checks without exposing prompt internals |
| MoonDesk Inbox | available as the selected MoonBook's user-visible `inbox/` folder with Finder reveal and explicit import alternatives |
| Document-native change review | available for the supported DOCX/XLSX/PPTX subset with before/proposed comparison, semantic change labels, reject and validated apply |
| Cross-document synthesis | available through pinned, path-preserving sources routed to the general MoonClaw agent |
| Quiet background work and automation receipts | available with warning-only interruption, policy-aware automation cards and manual run controls |
| Work Package export | available as a user-facing HTML evidence package containing conversation, results, reviews, sources and warnings without hidden reasoning |
| Localization, keyboard, reduced-motion and responsive UX | repository-local automated gate complete |
| Signed, notarized clean-machine release | not ready; external qualification remains blocked |

## Capability-truth rule

Every executable canvas node must come from the selected MoonBook's
`flow/work-graph.json` with contract `moonsuite.work-model.v1` and resolve
exactly against a `moonflow.capability-catalog.v1`. The catalog is derived from
an installed manifest plus a healthy adapter declaration and contains the
versioned operation, input and output schemas, authority class, claim ceiling,
review requirement, and endpoint evidence. Missing or incompatible evidence is
shown as unavailable. MoonDesk must never infer a callable operation from a
product name, palette row, repository, or friendly alias.

The Rabbita Flow surface exposes declaration and operation identities,
input/output schemas, requested authority, required claim, acceptance criteria,
primary artifacts, timeout, adapter claim ceiling, review requirement, and
health evidence. Inventory presence is not adapter readiness. Missing catalog,
validation, adapter, or health evidence remains explicitly unavailable.

MoonFind's locally validated robotics reference has 63 stages, 43 unique exact
operations, 63 typed primary requests, and 11 domain-product owners: MoonBook,
MoonCast, MoonChat, MoonClaw, MoonFind, MoonMold, MoonMoon, MoonProj, MoonRobo,
MoonTown, and MoonVis. MoonFlow, MoonGate, and MoonLib are support-plane
dependencies, not extra work items. MoonMini and MoonStat are not active graph
products.

## Application boundary

Packs own their UI and domain vocabulary. MoonDesk provides generic hosting,
navigation, authority, evidence, review and lifecycle contracts. A pack upgrade
or uninstall must preserve user-owned accepted evidence and assets.

Publication, financial trading, physical robot commands, and activation of a
learning or policy change are separately authorized effects. Selection on the
canvas does not grant any of them.

## Operation and recovery

MoonDesk must expose which local services are running, why an application or
node is unavailable, how to retry or recover, and which state is durable. It
must preserve MoonFind's reviewable desired graph separately from MoonFlow's
executable Work model. MoonFlow receives a dependency-closed selection and
performs catalog-backed validation and conformant import, and MoonDesk presents
the result instead of claiming execution itself. MoonDesk pins one catalog digest
and one server-UTC evaluation time across validation and import, then persists
the catalog snapshot, validation report, and import receipt under
`.moonsuite/products/moondesk/moonflow-imports/<digest>/`.

Run autonomy, intervention-scorecard, and control data are evidence, not UI
defaults. When persisted evidence is absent, MoonDesk shows it as unavailable
and withholds the corresponding controls. When present, pause, resume, cancel,
and authority changes delegate to MoonFlow's control protocol. MoonDesk does
not rank or write MoonFlow control state itself.

## Verification

Use the repository's targeted MoonBit tests during implementation. Release
validation additionally requires:

- a clean-machine application launch.
- one complete human review and pack-app workflow.
- service restart and state recovery.
- direct file open-edit-save-reopen.
- update and rollback evidence.

## Release gates and next milestones

- Clear the warning-clean and latest-commit hosted-CI release blockers.
- Sign and notarize one immutable candidate.
- Prove clean-machine install, update, interruption, rollback and removal.
- Complete the frozen 24-hour lifecycle and resource soak.
- Exercise one live 63-stage graph with host-published, unexpired adapter
  health, real credentials, named reviewers, and restart evidence.
- Keep provider licensing, media rights, financial-data licensing, customer
  acceptance, robotics safety, and physical authority as external product
  gates, repository fixtures cannot satisfy them.
