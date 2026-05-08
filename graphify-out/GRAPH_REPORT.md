# Graph Report - sorikyo-flagship  (2026-04-30)

## Corpus Check
- 95 files · ~87,995 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 184 nodes · 124 edges · 5 communities detected
- Extraction: 73% EXTRACTED · 27% INFERRED · 0% AMBIGUOUS · INFERRED: 34 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 5|Community 5]]

## God Nodes (most connected - your core abstractions)
1. `createClient()` - 26 edges
2. `createInvoice()` - 4 edges
3. `sendMessage()` - 4 edges
4. `submitOnboarding()` - 4 edges
5. `createDesignSubmission()` - 3 edges
6. `updateDesignStatus()` - 3 edges
7. `updateProjectStatus()` - 3 edges
8. `sitemap()` - 2 edges
9. `handleSubmit()` - 2 edges
10. `PortalLayout()` - 2 edges

## Surprising Connections (you probably didn't know these)
- `updateProjectTimeline()` --calls--> `createClient()`  [INFERRED]
  src\app\actions\projects.ts → src\lib\supabase\server.ts
- `sitemap()` --calls--> `createClient()`  [INFERRED]
  src\app\sitemap.ts → src\lib\supabase\server.ts
- `PortalLayout()` --calls--> `createClient()`  [INFERRED]
  src\app\(portal)\layout.tsx → src\lib\supabase\server.ts
- `SettingsPage()` --calls--> `createClient()`  [INFERRED]
  src\app\(portal)\dashboard\settings\page.tsx → src\lib\supabase\server.ts
- `convertLeadToProject()` --calls--> `createClient()`  [INFERRED]
  src\app\actions\admin.ts → src\lib\supabase\server.ts

## Communities

### Community 0 - "Community 0"
Cohesion: 0.07
Nodes (19): convertLeadToProject(), toggleProjectStatus(), createMilestone(), deleteMilestone(), reorderMilestones(), updateMilestone(), createProjectPhase(), updatePhaseStatus() (+11 more)

### Community 1 - "Community 1"
Cohesion: 0.14
Nodes (8): createDesignSubmission(), updateDesignStatus(), submitOnboarding(), async(), sendAdminNotificationEmail(), sendDesignSubmissionEmail(), sendInvoiceNotificationEmail(), handleSubmit()

### Community 2 - "Community 2"
Cohesion: 0.29
Nodes (2): createInvoice(), handleSubmit()

### Community 3 - "Community 3"
Cohesion: 0.33
Nodes (5): sendMessage(), sendNewMessageEmail(), fetchMessages(), handleSend(), scrollToBottom()

### Community 5 - "Community 5"
Cohesion: 0.4
Nodes (3): updateProjectStatus(), updateProjectTimeline(), onDragEnd()

## Knowledge Gaps
- **Thin community `Community 2`** (7 nodes): `createInvoice()`, `handleAddLineItem()`, `handleLineItemChange()`, `handleRemoveLineItem()`, `handleSubmit()`, `invoices.ts`, `NewInvoiceForm.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `createClient()` connect `Community 0` to `Community 1`, `Community 2`, `Community 3`, `Community 5`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Why does `createInvoice()` connect `Community 2` to `Community 0`, `Community 1`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Why does `sendMessage()` connect `Community 3` to `Community 0`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Are the 25 inferred relationships involving `createClient()` (e.g. with `sitemap()` and `PortalLayout()`) actually correct?**
  _`createClient()` has 25 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `createInvoice()` (e.g. with `createClient()` and `sendInvoiceNotificationEmail()`) actually correct?**
  _`createInvoice()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `sendMessage()` (e.g. with `createClient()` and `sendNewMessageEmail()`) actually correct?**
  _`sendMessage()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `submitOnboarding()` (e.g. with `handleSubmit()` and `createClient()`) actually correct?**
  _`submitOnboarding()` has 3 INFERRED edges - model-reasoned connections that need verification._