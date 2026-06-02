# Job Detail — Implementation Plan

**Created:** 2026-04-02
**Status:** Planning confirmed — implementation in progress
**Route:** `/jobs/pending-requests/request-detail` (existing), `/jobs/job-list/job-detail` (new)
**Layout:** ProtectLayout

---

## Requirements (confirmed)

Refactor the existing `request-detail` feature into a unified `job-detail` feature that can be used from both **Pending Requests** and **Job List** contexts.

- Both views display the same job detail data (same API: `getPartTimeJobDetail`)
- Both share the same UI layout: HeaderSection, ContentTabBar (Job Details / Total Applicants), and `ReviewJobPostContent`
- Differences are controlled via a `mode` prop:
  - `mode = "pending"` → shows Approve/Reject action bar, status chip reflects job status
  - `mode = "view"` → shows Edit button (navigates to edit page), status chip from real data, shows Target Audience / Posting Schedule

---

## Clarifications & Decisions

- **Q: Should we reuse request-detail or create a separate feature?**
  A: Reuse and rename to `job-detail` since 80%+ of the code is identical.

- **Q: How to handle the different actions?**
  A: A `mode` prop passed from the page level controls which action bar is shown.

- **Q: What about the old request-detail feature?**
  A: It will remain for now and be cleaned up separately. The new `job-detail` will be built as a standalone feature. Migration of the pending-requests page can follow.

---

## Folder & File Plan

```
src/features/job-detail/
├── docs/
│   └── plan.md                        # This file
├── screens/
│   └── JobDetail.tsx                  # Main screen, accepts mode prop
├── components/
│   ├── HeaderSection.tsx              # Job title, status chip, job ID, createdAt, createdBy
│   ├── ContentTabBar.tsx              # Tab bar: Job Details / Total Applicants
│   └── JobDetailContent.tsx           # Job detail tab content with action bar based on mode
├── hooks/
│   ├── useJobDetailStore.tsx          # Zustand context store (with mode)
│   ├── useJobDetailQuery.ts           # GET job detail API
│   ├── useJobDetailMutation.ts        # Approve/Reject mutations (used only in pending mode)
│   └── usePackageQuery.ts             # GET packages available (reused from request-detail)
├── types/
│   └── index.ts                       # JobDetail types, DialogValues, JobDetailMode
├── locales/
│   ├── en.json
│   └── th.json
└── index.ts                           # Barrel export
```

Page files:
- `src/pages/jobs/job-list/job-detail/index.tsx` — NEW page (mode="view")
- `src/pages/jobs/pending-requests/request-detail/index.tsx` — UPDATE to use new feature (mode="pending")

---

## State Plan

| Field             | Type                       | Description                       |
|-------------------|----------------------------|-----------------------------------|
| mode              | `JobDetailMode`            | "pending" or "view"               |
| form              | `DialogValues`             | Mapped form data for ReviewJobPostContent |
| jobDetail         | `JobDetail`                | Raw API response                  |
| modelApproveOpen  | `boolean`                  | Approve dialog visibility         |
| modelRejectOpen   | `boolean`                  | Reject dialog visibility          |
| package           | `PackagesAvailableResponse`| Package data for approve flow     |

---

## Types Plan

```ts
export type JobDetailMode = "pending" | "view";

// Reuse existing types: JobDtail, DialogValues, Specialties from request-detail
```

---

## Hook Plan

| Hook                     | Purpose                          | Endpoint / Source                     |
|--------------------------|----------------------------------|---------------------------------------|
| useJobDetailStore        | Shared Zustand state + mode      | —                                     |
| useJobDetailQuery        | GET job detail                   | medimatchBackofficeJobService.getPartTimeJobDetail |
| useJobDetailMutation     | POST approve / reject            | approvePartTimeJob, rejectPartTimeJob |
| usePackageQuery          | GET packages available           | packageService.getFacilityPackagesAvailable |

---

## Component Plan

| Component          | Purpose                                    | Hooks consumed                             |
|--------------------|--------------------------------------------|--------------------------------------------|
| HeaderSection      | Title, status chip (dynamic), meta info    | useJobDetailStore, useTranslation          |
| ContentTabBar      | Tab switching: Job Details / Applicants    | useJobDetailStore (totalApplicants)        |
| JobDetailContent   | Review content + action bar (mode-based)   | useJobDetailStore, useJobDetailQuery, useJobDetailMutation, useTranslation |

---

## Translation Keys Plan

```json
{
  "title": "{{title}}",
  "job_id": "Job ID :",
  "create_date": "Create Date :",
  "create_by": "Create by :",
  "job_edit_history": "Job edit history",
  "edit": "Edit",
  "button": {
    "approve_job": "Approve Job",
    "reject_job": "Reject Job"
  },
  "model": {
    "approve_job": {
      "title": "Package & Approve Job Posting",
      "description": "Select a package to deduct credits for this post. Job will go live instantly after creation."
    },
    "reject_job": {
      "title": "Confirm rejection",
      "description": "Are you sure you want to reject this job?",
      "label": "Rejection Reasons",
      "placeholder": "Reason for Job request rejection"
    }
  }
}
```

---

## Route Registration

Add to `applicationPrivatePaths` in `src/types/applicationPath.ts`:
```
"/jobs/job-list/job-detail"
```

Add i18n namespace `job_detail` in `src/i18n/index.ts`.

---

## Execution Order

1. Create `types/index.ts`
2. Create `hooks/useJobDetailStore.tsx`
3. Create `hooks/useJobDetailQuery.ts`
4. Create `hooks/useJobDetailMutation.ts`
5. Create `hooks/usePackageQuery.ts`
6. Create `locales/en.json` and `locales/th.json`
7. Create `components/HeaderSection.tsx`
8. Create `components/ContentTabBar.tsx`
9. Create `components/JobDetailContent.tsx`
10. Create `screens/JobDetail.tsx`
11. Create `index.ts` (barrel export)
12. Create page file `src/pages/jobs/job-list/job-detail/index.tsx`
13. Update page file `src/pages/jobs/pending-requests/request-detail/index.tsx`
14. Register route in `applicationPath.ts`
15. Register i18n namespace in `src/i18n/index.ts`
