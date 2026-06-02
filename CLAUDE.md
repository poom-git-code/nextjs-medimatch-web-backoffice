# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> For the full development guideline, see [instruction.md](instruction.md).

---

## Commands

```bash
npm run dev        # Start dev server with Turbopack
npm run build      # Build for production
npm run lint       # Run Next.js lint
npm run eslint:fix # Auto-fix ESLint errors
```

No test runner is configured in this project.

---

## Architecture Overview

**Framework:** Next.js with **Pages Router** (`src/pages/`) — 100% client-side rendering. No `getServerSideProps`, no `getStaticProps`, no Server Components. Do NOT add `'use client'` directives.

**Admin app:** All routes are protected by `RouteGuard` in `src/pages/_app.tsx` unless listed in `applicationPublicPaths` (`src/shared/types/applicationPath.ts`).

### Provider Tree (order matters)

```
I18nProvider → NuqsAdapter → QueryProvider → ServicesProvider → UserContextProvider → RouteGuard
```

### Path Aliases (`tsconfig.json`)

| Alias | Path |
|---|---|
| `@components/*` | `src/components/*` |
| `@features/*` | `src/features/*` |
| `@hooks/*` | `src/hooks/*` |
| `@services/*` | `src/services/*` |
| `@libs/*` | `src/libs/*` |
| `@providers/*` | `src/providers/*` |
| `@shared/types/*` | `src/types/*` |
| `@i18n/*` | `src/i18n/*` |

---

## Feature Structure

Every feature lives in `src/features/<feature-name>/`:

```
src/features/<feature-name>/
├── screens/           # Main entry point — thin layout, composes section components
├── components/        # Section components (HeaderSection, FilterPanel, ContentTable, etc.)
├── hooks/
│   ├── use<Feature>Store.tsx       # Context-based Zustand store
│   ├── use<Feature>Query.ts        # GET (react-query)
│   ├── use<Feature>Mutation.ts     # POST/PATCH/DELETE (react-query)
│   ├── use<Feature>Form.ts         # Zod + @tanstack/react-form
│   └── use<Feature>UrlState.ts     # URL query params (nuqs)
├── types/index.ts
├── locales/en.json, th.json
└── index.ts           # Barrel: exports Screen + translationEN + translationTH
```

Page files at `src/pages/<route>/index.tsx` are thin shells: render `<Head>`, mount the Screen, assign `getLayout` (`PublicLayout` or `ProtectLayout`).

---

## Key Patterns

### Navigation
Always use `resolveApplicationPath` — never hardcode route strings:
```ts
router.push(resolveApplicationPath('/orders/:id', { id: String(id) }));
```
New routes must be registered in `applicationPublicPaths` or `applicationPrivatePaths`.

### Service Layer
Class-based services in `src/services/`. Each method has its own static path method defined directly above it. Register new services in `src/providers/ServicesProvider.tsx`. Use `useServices()` hook to access them in queries/mutations.

### Zustand Store
Context-based (not global) — wrap screen with `<FeatureStoreProvider>`. Dialog open/close and selected-item state live in the store, not local `useState`.

### Forms
Use `@/hooks/useForm` (wraps `@tanstack/react-form`) with `zod` schema. Bind fields via `form.Field` render prop.

### Tables
Use shared `DataTable` from `src/components/shared/ActionTabel` with `ColumnDef<T>[]` from `@tanstack/react-table`. Pagination state lives in the feature Zustand store.

### Error Handling
Use typed error classes (`HandledApiError` subclasses with static `code`) from `src/services/_restClient/`. Check with `instanceof` in components. The `RestClient` auto-retries 401 — do not handle manually.

### Toasts
`useToast()` hook: `toastActions.success/error/warning/info(message)`. Messages must be translated strings.

### Permissions
Use `useRequireRoles` at the Container/screen level with `AuthorizedWrapper`. Roles defined in `src/domains/roles.domain.ts`.

---

## Styling Rules

- **Tailwind CSS only** — no inline `style`, no CSS modules, no MUI
- Use `cn()` from `@/libs/utils` for conditional classes
- **All UI primitives** from `src/components/ui/` (shadcn/ui pattern — Radix UI + Tailwind)
- **Design tokens** defined as CSS custom properties in `src/styles/globals.css` under `@theme {}` — never hardcode hex/px values
- Shared logic-bearing components (DataTable, ConfirmDialog, etc.) go in `src/components/shared/`

---

## i18n

- All user-facing text must be translated in both `en.json` and `th.json` (identical keys)
- Use `useTranslation('<feature_namespace>')` in components
- After creating locale files, register them in `src/i18n/index.ts` (import from barrel, add to `namespaces` array and both resource objects)

---

## Formatting Utilities

Use shared formatters from `@libs/utils/formatters` — never `toLocaleDateString()` or manual string concatenation for display output.
