# Requirements Schema

This file defines a stable, implementation-friendly structure for the shared requirements document.

Use this schema by default so:

- the generated requirement document is consistent
- pages can map to sections reliably
- AI can update only the needed fields
- viewer and editor features can share one source of truth

## Design Principles

The schema should be:

- readable by humans
- easy for AI to patch
- stable across page revisions
- expressive enough for product review
- not overloaded with unnecessary fields

For user-facing fields, follow the language of the reference UI when one is provided. If the user explicitly requests another language, use that target language consistently.

## Document-Level Structure

The shared requirements document should have:

- document metadata
- section list

Recommended top-level shape:

```js
{
  documentId: "prototype-requirements",
  title: "Prototype Requirements",
  version: "0.1.0",
  updatedAt: "2026-04-26T10:00:00Z",
  updatedBy: "author-name",
  permissions: {
    authorIds: ["user-1"],
    editorIds: ["user-2"],
    viewerMode: "view-download"
  },
  sections: [
    // requirement sections
  ]
}
```

This can be stored as JSON, JS, or another structured format with equivalent fields.

## Section-Level Structure

Each page should map to one primary section in the shared requirements document.

Recommended section shape:

```js
{
  sectionId: "req-customer-list",
  pageId: "page-customer-list",
  pageTitle: "Customer List",
  pageMode: "list-page",
  route: "/customer-list",
  fileName: "customer-list.html",
  summary: "Browse, filter, and manage customer records.",
  pageGoal: "Help business users quickly locate and act on customer records.",
  targetUsers: ["sales-ops", "customer-success-manager"],
  mainModules: [
    "page-header",
    "search-filter-bar",
    "primary-actions",
    "customer-table"
  ],
  keyInteractions: [
    "search by customer name",
    "filter by status and owner",
    "open detail page from a row",
    "confirm before deleting a record"
  ],
  businessRules: [
    "Only active customers can be assigned to new plans.",
    "Deleted records require confirmation."
  ],
  dataRules: [
    "Table shows latest synced owner information.",
    "Status filter defaults to all."
  ],
  edgeCases: [
    "No results after filter combination.",
    "User lacks delete permission."
  ],
  unresolvedQuestions: [
    "Should bulk delete be supported?"
  ],
  notes: [
    "Use mock data in low-fi output."
  ]
}
```

## Required Section Fields

These fields should exist for every section:

- `sectionId`
- `pageId`
- `pageTitle`
- `pageMode`
- `summary`
- `pageGoal`
- `mainModules`
- `keyInteractions`

## Recommended Section Fields

These fields should usually exist:

- `route` or `fileName`
- `targetUsers`
- `businessRules`
- `dataRules`
- `edgeCases`
- `unresolvedQuestions`

## Optional Section Fields

Use only when helpful:

- `states`
- `permissions`
- `dependencies`
- `apiNotes`
- `metrics`
- `attachments`
- `reviewHistory`

## Per-Field Guidance

### `summary`

One short sentence describing what the page is for.

### `pageGoal`

One or two sentences describing the user's main task or the communication goal.

### `mainModules`

List the primary page regions or feature blocks, using stable identifiers where possible.

### `keyInteractions`

List the interactions that matter to product review. Focus on meaningful actions, not every click target.

### `businessRules`

List rules that affect what users can do, what content is shown, or what decisions are allowed.

### `dataRules`

List rules about field defaults, data origin, filtering behavior, sorting assumptions, or freshness.

### `edgeCases`

List important failure modes, empty states, boundary states, or permission differences.

### `unresolvedQuestions`

List open decisions that still need stakeholder input.

## Role and Permission Guidance

The document-level permissions and any section-level permissions should support:

- author/editor: view, edit, download
- viewer: view, download

If a section has special restrictions, keep them explicit in a `permissions` field instead of scattering permission logic across unrelated files.

## UI Rendering Guidance

When this schema is rendered in the prototype:

- show the current section title clearly
- allow navigation to neighboring sections
- make required information easy to scan
- show edit controls only to users with edit rights
- keep download available for both editor and viewer roles when allowed

## Editing Guidance

To keep AI edits localized:

- update one section at a time
- preserve `sectionId` and `pageId`
- do not rename stable IDs unless the page identity truly changes
- prefer appending fields over changing meaning of existing fields

## Minimum Viable Schema

If the prototype is simple, this smaller shape is acceptable:

```js
{
  title: "Prototype Requirements",
  sections: [
    {
      sectionId: "req-example",
      pageId: "page-example",
      pageTitle: "Example Page",
      pageMode: "list-page",
      summary: "Short description.",
      pageGoal: "What this page helps users do.",
      mainModules: ["header", "filters", "list"],
      keyInteractions: ["search", "open detail"]
    }
  ]
}
```

Use the full schema when the prototype is intended for review, collaboration, or iterative editing.
