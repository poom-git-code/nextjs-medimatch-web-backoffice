---
description: Feature development guideline - rules, patterns, code style, folder structure, hooks, components, and step-by-step workflow
---

# Feature Development Instruction

This document defines the standard rules, patterns, and step-by-step workflow for developing a new feature in this codebase. All AI assistants and developers must follow this guideline strictly.

--- 

## 0. Project Architecture

- **Framework**: Next.js with **Pages Router** (`src/pages/`)
- **Rendering**: **100% client-side** — no `getServerSideProps`, no `getStaticProps`, no server components
- **Admin website**: All pages are protected behind authentication except explicitly public paths
- **Routing**: File-based via `src/pages/` — each page file maps directly to a URL
- **Page file responsibility**: A page file (`src/pages/<route>/index.tsx`) is a thin shell that:
  1. Renders `<Head>` with the page title
  2. Mounts the feature Screen component from `src/features/<feature-name>/`
  3. Assigns `getLayout` for layout wrapping (e.g., `PublicLayout`, `ProtectLayout`)
- **No `'use client'` directive needed** — Pages Router does not use React Server Components, so this directive has no effect and must NOT be added to page files

### Authentication & Guard Flow

Authentication is handled globally in `src/pages/_app.tsx` via two layers:

1. **`UserContextProvider`** (`src/providers/UserContextProvider.tsx`):
   - Wraps the entire app
   - On every first load, if an `accessToken` exists in the auth store, it calls `/me` API
   - On success: populates user context (`firstname`, `lastname`, `role`, `facilityId`, etc.) and sets `isReady = true`
   - On error: redirects to `/sign-in`

2. **`RouteGuard`** (inside `_app.tsx`):
   - Uses `useUserContext()` for `state.isReady` and `useAuth()` for `authState.authenticated`
   - Waits for client hydration (`isHydrated`) before making any redirect decisions
   - If not on a public path and not authenticated → redirects to `/sign-in`
   - Shows `<LoadingScreen>` until hydrated and user context is ready (for protected paths)

### Public vs Protected Paths

Public paths are declared in `src/shared/types/applicationPath.ts` as `applicationPublicPaths`. Any path not in this list is automatically protected by `RouteGuard`.

### App Provider Tree (order matters)

```tsx
<I18nProvider>
  <NuqsAdapter>
    <QueryProvider>
      <ServicesProvider>
        <UserContextProvider>
          <Toaster />
          <RouteGuard>
            <main>
              <AnimatePresence>
                {getLayout(<Component {...pageProps} />)}
              </AnimatePresence>
            </main>
          </RouteGuard>
        </UserContextProvider>
      </ServicesProvider>
    </QueryProvider>
  </NuqsAdapter>
</I18nProvider>
```

---

## 1. Folder Structure

Every feature lives under `src/features/<feature-name>/` with the following structure:

```
src/features/<feature-name>/
├── screens/           # Main screen(s) - entry point of the feature
│   └── <FeatureName>.tsx
├── components/        # UI section components used by the screen
│   ├── HeaderSection.tsx
│   ├── FilterPanel.tsx
│   ├── ContentTable.tsx
│   └── FooterSection.tsx
├── hooks/             # All hooks for this feature
│   ├── use<FeatureName>Store.tsx        # Zustand context-based store
│   ├── use<FeatureName>Query.ts         # GET API calls (react-query)
│   ├── use<FeatureName>Mutation.ts      # POST/PATCH/DELETE API calls (react-query)
│   ├── use<FeatureName>Form.ts          # Form controller (zod + @tanstack/react-form)
│   └── use<FeatureName>UrlState.ts      # URL query string state (nuqs)
├── types/             # TypeScript types and enums for this feature
│   └── index.ts
├── locales/           # i18n translation files
│   ├── en.json
│   └── th.json
└── index.ts           # Barrel export: Screen + translations
```

The corresponding page file lives at `src/pages/<route>/index.tsx` and is a thin shell only:

```tsx
// src/pages/orders/index.tsx
import ProtectLayout from "@components/layout/ProtectLayout";
import { OrderListScreen } from "@features/order-list";
import Head from "next/head";
import { ReactElement } from "react";

const page = () => {
  return (
    <>
      <Head>
        <title>Orders</title>
      </Head>
      <OrderListScreen />
    </>
  );
};

page.getLayout = function getLayout(page: ReactElement) {
  return <ProtectLayout>{page}</ProtectLayout>;
};

export default page;
```

Use `PublicLayout` for public pages and `ProtectLayout` for authenticated pages.

---

## 2. Naming Conventions

- **Folders**: kebab-case (e.g., `order-list`, `user-management`)
- **Component files**: PascalCase (e.g., `OrderTable.tsx`, `FilterPanel.tsx`)
- **Hook files**: camelCase prefixed with `use` (e.g., `useOrderForm.ts`, `useOrderQuery.ts`)
- **Type files**: `index.ts` inside `/types`
- **Locale files**: `en.json`, `th.json` inside `/locales`
- **Screen files**: PascalCase (e.g., `OrderList.tsx`, `OrderDetail.tsx`)

---

## 3. Screen Pattern

The screen file is the **main entry point** of a feature. It must:

1. Wrap the content with `StoreProvider` (context-based Zustand store) — **only if the feature has shared state**
2. Contain a `Container` component that composes section components
3. Export a named screen component

A screen should be a **layout** that assembles section components. Each visual section (header, filter panel, content table, footer, etc.) must be a **separate component** in `/components`.

> **Note**: Do NOT add `'use client'` to screen files — this project uses Pages Router which is fully client-side. This directive is a Next.js App Router concept and is not applicable here.

```tsx
// screens/OrderList.tsx
import { OrderListStoreProvider } from '../hooks/useOrderListStore';
import { HeaderSection } from '../components/HeaderSection';
import { FilterPanel } from '../components/FilterPanel';
import { OrderTable } from '../components/OrderTable';

const Container: React.FC = () => {
  return (
    <Box>
      <HeaderSection />
      <FilterPanel />
      <OrderTable />
    </Box>
  );
};

export const OrderListScreen: React.FC = () => (
  <OrderListStoreProvider>
    <Container />
  </OrderListStoreProvider>
);
```

---

## 4. Component Pattern

- Each section of the screen is a **separate component** in `/components`
- Components can use **any hook** from the same feature's `/hooks` folder (shared hooks)
- Components must be PascalCase named exports
- Do NOT add `'use client'` — Pages Router is fully client-side
- Use `useTranslation('<feature_namespace>')` for all user-facing text
- Use components from `src/components/ui/` for all UI — never MUI or any other library

---

## 5. Hook Patterns

All hooks in a feature are **shared** — any component within the same feature can use any hook.

### 5.1 Store (`use<FeatureName>Store.tsx`)

Context-based Zustand store. Contains **all shared state** for the feature.

```tsx
import React, { createContext } from 'react';
import { createStore, useStore } from 'zustand';
import useFactoryRef from '@/hooks/useFactoryRef';

// State
export interface OrderListState {
  page: number;
  pageSize: number;
  search: string;
  isDialogOpen: boolean;
  selectedItem: OrderItem | null;
}

// Initial State
const DEFAULT_INITIAL_STATE: OrderListState = {
  page: 1,
  pageSize: 25,
  search: '',
  isDialogOpen: false,
  selectedItem: null,
};

// Actions
export type OrderListActions = {
  setPage: (page: number) => void;
  setPageSize: (size: number) => void;
  setSearch: (search: string) => void;
  setDialogOpen: (open: boolean) => void;
  setSelectedItem: (item: OrderItem | null) => void;
};

export type OrderListStore = OrderListState & OrderListActions;

const useOrderListStoreInternal = createStore<OrderListStore>()((set, get) => ({
  ...DEFAULT_INITIAL_STATE,
  setPage: (page) => set({ page }),
  setPageSize: (size) => set({ pageSize: size }),
  setSearch: (search) => set({ search }),
  setDialogOpen: (open) => set({ isDialogOpen: open }),
  setSelectedItem: (item) => set({ selectedItem: item }),
}));

export const OrderListStoreContext = createContext<typeof useOrderListStoreInternal | null>(null);

export const OrderListStoreProvider = ({ children }: { children: React.ReactNode }) => {
  const store = useFactoryRef(() => useOrderListStoreInternal);
  return <OrderListStoreContext.Provider value={store}>{children}</OrderListStoreContext.Provider>;
};

export const useOrderListStore = () => {
  const value = React.useContext(OrderListStoreContext);
  if (value === undefined || value === null) {
    throw new Error('useOrderListStore must be used within a Provider');
  }
  return useStore(value);
};
```

### 5.2 Query (`use<FeatureName>Query.ts`)

For **GET** API calls using `@tanstack/react-query`.

```ts
import { useQuery } from '@tanstack/react-query';
import { useServices } from '@/providers/ServicesProvider';
import { useMemo } from 'react';

export const ORDER_LIST_QUERY_KEY = ['order-list'];

export const useOrderListQuery = (page: number, pageSize: number, search?: string) => {
  const { orderService } = useServices();

  const query = useQuery({
    queryKey: [...ORDER_LIST_QUERY_KEY, page, pageSize, search],
    queryFn: async () => orderService.getOrders(page, pageSize, search),
    enabled: true,
    refetchInterval: 0,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });

  const data = useMemo(() => {
    if (!query.data) return { items: [], total: 0, totalPages: 0 };
    return {
      items: query.data.data,
      total: query.data.total,
      totalPages: query.data.totalPages,
    };
  }, [query.data]);

  return {
    // state
    data,
    isLoading: query.isFetching,
    error: query.error,
    // actions
    refetch: query.refetch,
  };
};
```

### 5.3 Mutation (`use<FeatureName>Mutation.ts`)

For **POST / PATCH / DELETE** API calls using `@tanstack/react-query`.

```ts
import { useMutation } from '@tanstack/react-query';
import { useServices } from '@/providers/ServicesProvider';

export type UseOrderMutationProps = {
  onSuccess?: () => void;
  onError?: (error: Error | undefined) => void;
};

export const useOrderMutation = ({ onSuccess, onError }: UseOrderMutationProps) => {
  const { orderService } = useServices();

  const mutation = useMutation({
    mutationFn: async (data: CreateOrderPayload) => {
      return orderService.createOrder(data);
    },
    onError: (error: Error | undefined) => {
      onError?.(error);
    },
    onSuccess: () => {
      onSuccess?.();
    },
  });

  return {
    // state
    error: mutation.error,
    isLoading: mutation.isPending,
    // actions
    execute: mutation.mutate,
    clear: mutation.reset,
  };
};
```

### 5.4 Form (`use<FeatureName>Form.ts`)

Form controller using `zod` for validation and `@/hooks/useForm` (wraps `@tanstack/react-form`).

```ts
import { useMemo } from 'react';
import { useForm } from '@/hooks/useForm';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';

export type OrderFormValues = {
  name: string;
  quantity: number;
  note: string;
};

const initFormValues: OrderFormValues = {
  name: '',
  quantity: 1,
  note: '',
};

export const useOrderForm = (
  action: (data: OrderFormValues) => void,
  initValues: Partial<OrderFormValues> = initFormValues,
) => {
  const [t, i18n] = useTranslation('order');

  const schema = useMemo(() => {
    return z.object({
      name: z.string().min(1, t('validation.name_required')),
      quantity: z.number().min(1, t('validation.quantity_min')),
      note: z.string().optional(),
    });
  }, [i18n.language, t]);

  const form = useForm<OrderFormValues>({
    action,
    schema: schema as never,
    initFormValues: {
      ...initFormValues,
      ...initValues,
    },
  });

  return form;
};

export type OrderForm = ReturnType<typeof useOrderForm>;
```

### 5.5 URL State (`use<FeatureName>UrlState.ts`)

Query string state management using `nuqs`.

```ts
import { useQueryState } from 'nuqs';

const parseAsString = {
  parse: (value: string) => value,
  serialize: (value: string | null | undefined) => value ?? '',
};

const parseAsInteger = {
  parse: (value: string) => parseInt(value, 10),
  serialize: (value: number | null | undefined) => value?.toString() ?? '',
};

export const useOrderUrlState = () => {
  const [tab, setTab] = useQueryState('tab', parseAsString);
  const [page, setPage] = useQueryState('page', parseAsInteger);

  return { tab, setTab, page, setPage };
};

export type OrderUrlState = ReturnType<typeof useOrderUrlState>;
```

---

## 6. Types Pattern (`types/index.ts`)

- Define all **feature-specific** types, interfaces, and enums here
- Use `enum` for fixed sets of values (e.g., view modes, states, tab keys)
- Use `type` or `interface` for data shapes

```ts
export enum ViewMode {
  TABLE = 'table',
  GRID = 'grid',
}

export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
}

export type OrderItem = {
  id: number;
  name: string;
  status: OrderStatus;
  createdAt: string;
};
```

---

## 7. Styling Rules

### 7.1 CSS — Tailwind Only

- **All styling must use Tailwind CSS utility classes** — no inline `style` props, no CSS Modules, no `styled-components`, no MUI `sx` prop
- Apply classes directly on JSX elements via `className`
- Use `cn()` (class-name merge utility) when conditional class names are needed

```tsx
import { cn } from '@/libs/utils';

<div className={cn('flex items-center gap-2', isActive && 'text-text-primary')} />
```

### 7.2 UI Components — shadcn/ui via `src/components/ui/`

- **All UI components must come from `src/components/ui/`** — this is the single source of truth for shared UI primitives
- **Never use MUI, Ant Design, or any other third-party component library** for UI — not even a single component
- If a required component does not exist in `src/components/ui/`, **create a new one based on shadcn/ui** (using Radix UI primitives + Tailwind) following the same pattern as existing components

#### Adding a new UI component

1. Create the file at `src/components/ui/<ComponentName>.tsx`
2. Base it on the corresponding shadcn/ui recipe (Radix UI primitive + Tailwind variants)
3. Do not mix in MUI, Ant Design, or any other library
4. Export all sub-components as named exports matching the shadcn convention

### 7.3 Design Tokens — `src/styles/globals.css`

- **Colors, font weights, font sizes, shadows, spacing, or any value that applies globally across the app must be defined as CSS custom properties inside `@theme { }` in `src/styles/globals.css`**
- Never hardcode hex values, pixel sizes, or shadow values directly in component `className` strings — reference the token instead
- Token naming follows the existing convention: `--color-<semantic-name>`, `--shadow-<name>`, `--font-family-<name>`
- Once defined in `globals.css`, the token is automatically available as a Tailwind utility class (e.g., `--color-text-primary` → `text-text-primary`, `bg-text-primary`)

```css
/* src/styles/globals.css — adding a new token */
@theme {
  --color-brand-teal: #0bb7a0;   /* then use: text-brand-teal, bg-brand-teal */
}
```

---

## 8. Shared Components (`src/components/shared/`)

Shared components live in `src/components/shared/` and are available to any feature. They are **distinct from both UI primitives (`src/components/ui/`) and feature-scoped components**.

### 8.1 What belongs in `src/components/shared/`

A shared component **must satisfy all three criteria**:

1. **Contains logic beyond pure rendering** — it encapsulates behaviour, state, or library integration (e.g., table sort/pagination logic, controlled input handling, locale switching)
2. **Composes one or more UI primitives** from `src/components/ui/` into a higher-level, opinionated module
3. **Is genuinely reusable across multiple features** — not created for a single feature's convenience

**Good examples:**

| Component | Why it belongs here |
|---|---|
| `DataTable` | Integrates `@tanstack/react-table` (sorting, pagination, row-selection logic) on top of `<Table>` primitives |
| `LanguageSwitcher` | Encapsulates i18n switching logic, not just a styled button |
| `ActionInputNumber` | Opinionated number input with keyboard guard behaviour and float-label layout |

### 8.2 What does NOT belong in `src/components/shared/`

- **Thin wrappers that only restyle a primitive** — if a component only adds `className` props or default prop values to a `src/components/ui/` primitive, it is unnecessary indirection. Add the variant directly to the UI primitive instead, or just use `className` at the call site.
- **Feature-specific dialog layouts** — a dialog whose title, description, and button labels are tightly tied to one feature's UX must live inside that feature's `/components` folder, not in shared.

### 8.3 Acceptable dialog patterns in shared

A dialog **may** live in `src/components/shared/` only if it is fully generic and domain-agnostic:

```tsx
// src/components/shared/ConfirmDialog.tsx — acceptable
// Props: isOpen, onClose, onConfirm, title, description, confirmLabel, cancelLabel, isLoading

// src/components/shared/AlertDialog.tsx — acceptable
// Props: isOpen, onClose, title, description, severity ('info' | 'warning' | 'error')
```

### 8.4 Components only — no standalone hooks or utilities

`src/components/shared/` is for **React components only**. Do not place:
- Standalone hooks (`use*.ts`) — hooks that are truly cross-feature belong in `src/hooks/`
- Pure utility/helper functions — these belong in `src/libs/` or `src/shared/`

### 8.5 Decision checklist before adding to shared

1. Is it a React component (returns JSX)? If not → wrong folder
2. Does it contain logic (state, effects, library integration) — not just styling?
3. Will at least **two different features** use it?
4. Is it flexible enough via props, or does it bake in feature-specific copy/layout?
5. Would adding a variant to an existing `src/components/ui/` primitive be sufficient instead?

---

## 9. Layout Components (`src/components/layout/`)

Layout files define the **structural shell** of a page — how the viewport is divided into regions (sidebar, header, main content area, etc.). They must be generic enough to wrap any feature that uses that layout type.

### 9.1 What belongs in a layout

- Structural grid / flex containers that define regions
- App-wide chrome that appears on every page using this layout: `Navbar`, `Sidebar`, `LanguageSwitcher`, logo placement
- Slot for `{children}` where the feature content renders

### 9.2 What does NOT belong in a layout

- **Feature-specific visual content** — illustrations, marketing copy, feature-specific images
- **Business logic or data fetching** — layouts must not call APIs, read route state, or contain hooks beyond layout-level concerns
- **Hardcoded feature copy** — text specific to one feature/page

### 9.3 Correct pattern — use slot props for feature-specific content

```tsx
// src/components/layout/PublicLayout.tsx — generic
interface PublicLayoutProps {
  children: React.ReactNode;
  panel?: React.ReactNode;  // optional slot — feature fills this
  className?: string;
}

export function PublicLayout({ children, panel, className }: PublicLayoutProps) {
  return (
    <div className="grid h-screen lg:grid-cols-5">
      {panel && <div className="hidden lg:flex lg:col-span-2">{panel}</div>}
      <main className={cn('lg:col-span-3', className)}>{children}</main>
    </div>
  );
}
```

---

## 10. Routing & Formatting Utilities

### 10.1 Navigation — always use `resolveApplicationPath`

All programmatic navigation and route string references **must** go through `resolveApplicationPath` from `src/shared/types/applicationPath.ts`.

```ts
import { resolveApplicationPath } from '@shared/types/applicationPath';

// ✅ correct
router.replace(resolveApplicationPath('/dashboard'));
router.push(resolveApplicationPath('/orders/:id', { id: String(orderId) }));

// ❌ wrong — never hardcode route strings directly
router.push('/dashboard');
router.push(`/orders/${orderId}`);
```

**Rules:**
- Never pass a raw string literal to `router.push`, `router.replace`, `<Link href>`, or `redirect()`
- New routes must be registered in `applicationPublicPaths` or `applicationPrivatePaths` before use
- `resolveApplicationPath` returns `/404` for unknown paths — a TypeScript error means the path is not registered

### 10.2 Formatting — always use `src/libs/utils/formatters/index.ts`

All value formatting (dates, timestamps, numbers, currencies, durations, etc.) **must** use the shared formatter functions.

```ts
// ✅ correct
import { formatDate, formatCurrency } from '@libs/utils/formatters';
const label = formatDate(new Date(item.createdAt));
const price = formatCurrency(item.amount);

// ❌ wrong — inline ad-hoc formatting
const label = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
```

**Rules:**
- Use an existing formatter if it covers the use case
- If the required format does not exist, **add a new named export** to `src/libs/utils/formatters/index.ts` with a JSDoc comment
- Never use `toLocaleDateString()`, `toISOString()`, or manual string concatenation for display output

---

## 11. Barrel Export (`index.ts`)

Every feature must have an `index.ts` that exports the screen and translations:

```ts
import { OrderListScreen } from './screens/OrderList';
import translationEN from './locales/en.json';
import translationTH from './locales/th.json';

export { OrderListScreen, translationEN, translationTH };
```

---

## 12. Service Layer Pattern (`src/services/`)

API services use a class-based pattern with `RestClient` and typed response wrapper.

**Rules:**
- Every method must have its **own dedicated static path method** — no path reuse across methods
- Static path is defined directly above its corresponding async method
- The async method references the path via `ClassName.staticPathName(...)`

```ts
import { HeaderKeys, MediactResponse } from './_restClient/mediactRestClient';
import { RestClient } from './_restClient/restClient';

export class OrderService {
  constructor(private readonly restClient: RestClient) {}

  static getOrdersPath = (page: number, pageSize: number) => `v2/api/orders?page=${page}&pageSize=${pageSize}`;
  async getOrders(page: number, pageSize: number): Promise<GetOrdersResponse> {
    const response = await this.restClient.get<MediactResponse<GetOrdersResponse>>(
      OrderService.getOrdersPath(page, pageSize),
    );
    return response.data;
  }

  static createOrderPath = () => `v2/api/orders`;
  async createOrder(body: CreateOrderRequest): Promise<CreateOrderResponse> {
    const response = await this.restClient.post<MediactResponse<CreateOrderResponse>>(
      OrderService.createOrderPath(),
      { json: body },
    );
    return response.data;
  }

  static deleteOrderPath = (id: number) => `v2/api/orders/${id}`;
  async deleteOrder(id: number): Promise<void> {
    await this.restClient.delete<MediactResponse<void>>(
      OrderService.deleteOrderPath(id),
    );
  }
}
```

### Service Registration

To add a new service, update `src/providers/ServicesProvider.tsx`:

1. Add the type to the `ServicesProvider` interface
2. Instantiate with `useFactoryRef(() => new XxxService(restClient))`
3. Add to the context value object

```tsx
// src/providers/ServicesProvider.tsx
export type ServicesProvider = {
  orderService: OrderService;
  // ... other services
};

const orderService = useFactoryRef(() => new OrderService(restClient));

return (
  <ServicesProviderContext.Provider value={{ orderService, ... }}>
    {children}
  </ServicesProviderContext.Provider>
);
```

---

## 13. Locales Pattern (`locales/en.json`, `locales/th.json`)

- All user-facing text must be translated
- Use nested JSON structure grouped by section
- Both `en.json` and `th.json` must have identical keys
- Never leave a locale file empty (minimum `{}`)

```json
{
  "title": "Orders",
  "table": {
    "header": {
      "id": "ID",
      "name": "Name",
      "status": "Status"
    },
    "loading": {
      "body_text": "Loading data..."
    }
  },
  "button": {
    "submit": "Submit",
    "cancel": "Cancel"
  },
  "snackbar": {
    "success": "Operation successful",
    "error": "Something went wrong"
  }
}
```

### i18n Registration

After creating feature translations, register them in `src/i18n/index.ts`:

1. Import `translationEN` and `translationTH` from the feature barrel export
2. Add namespace string to the `namespaces` array
3. Add to both `en-EN` and `th-TH` resource objects

```ts
// src/i18n/index.ts
import { translationEN as orderListEN, translationTH as orderListTH } from "@features/order-list";

export const namespaces = ["order_list", /* ... other namespaces */] as const;

const resources = {
  "en-EN": {
    order_list: orderListEN,
    // ...
  },
  "th-TH": {
    order_list: orderListTH,
    // ...
  },
};
```

---

## 14. Error Handling Pattern

### API Error Classes

The project uses a **typed error hierarchy** defined in `src/services/_restClient/`. Each business error is a named class with a unique error code.

```typescript
// Error hierarchy
export class ApiError extends Error { ... }
export class HandledApiError extends ApiError { ... }    // known business errors
export class UnknownApiError extends ApiError { ... }    // unexpected errors

// Domain-specific errors (each with static code)
export class ErrorUsernameAlreadyExists extends HandledApiError {
  static readonly code = "1004";
}
export class ErrorEmailAlreadyExists extends HandledApiError {
  static readonly code = "1005";
}
```

### Using errors in mutations

Check error type with `instanceof` to show specific error messages:

```typescript
// In component — check mutation error type
const formattedError = useMemo(() => {
  if (!mutation.error) return null;
  return {
    username_exists: mutation.error instanceof ErrorUsernameAlreadyExists,
    email_exists: mutation.error instanceof ErrorEmailAlreadyExists,
  };
}, [mutation.error]);

// Render specific error messages
{formattedError?.username_exists && <InlineError message={t('error.username_exists')} />}
{formattedError?.email_exists && <InlineError message={t('error.email_exists')} />}
```

### Token refresh

The `RestClient` automatically retries on 401 with a refreshed token. Do not handle 401 errors manually in hooks or components.

---

## 15. Permission / Role-Based Rendering

Use `useRequireRoles` hook at the **screen level** (inside `Container`) to gate access.

```typescript
import { useRequireRoles } from '@/hooks/useRequireRoles';
import { Roles } from '@/domains/roles.domain';

const Container: React.FC = () => {
  const { AuthorizedWrapper } = useRequireRoles(
    [Roles.ADMIN, Roles.MANAGER],
    false, // forceRedirect — false to show fallback instead of redirecting
  );

  return (
    <AuthorizedWrapper fallback={<div>Unauthorized</div>}>
      <HeaderSection />
      <ContentTable />
    </AuthorizedWrapper>
  );
};
```

**Rules:**
- Apply at screen/Container level, not in page files or layouts
- Use `forceRedirect: true` to redirect unauthorized users to a default page
- Use `forceRedirect: false` to show a fallback component instead
- For conditional rendering within a component, use helper functions from `src/libs/utils/roleGuard.ts`

---

## 16. Table / DataTable Pattern

Tables use `@tanstack/react-table` via the shared `DataTable` component.

```typescript
import { ColumnDef } from '@tanstack/react-table';
import { DataTable } from '@/components/shared/ActionTabel';

const OrderTable: React.FC = () => {
  const { page, pageSize, setPage, setPageSize } = useOrderListStore();
  const { data, isLoading } = useOrderListQuery(page, pageSize);
  const [t] = useTranslation('order_list');

  const columns: ColumnDef<OrderItem>[] = [
    {
      id: 'id',
      accessorKey: 'id',
      header: t('table.header.id'),
      cell: ({ row }) => <span>{row.original.id ?? '-'}</span>,
    },
    {
      id: 'name',
      accessorKey: 'name',
      header: t('table.header.name'),
      cell: ({ row }) => <span>{row.original.name}</span>,
    },
    // ... more columns
  ];

  return (
    <DataTable
      columns={columns}
      data={data.items}
      pageIndex={page}
      pageCount={data.totalPages}
      pageSize={pageSize}
      onPageChange={(newPage) => setPage(newPage)}
      onPageSizeChange={(newSize) => { setPage(1); setPageSize(newSize); }}
      isLoading={isLoading}
      loadingTabel={
        <div className="flex flex-col gap-6 items-center">
          <LoadingSpin className="w-8! h-8!" />
          <p>{t('table.loading.body_text')}</p>
        </div>
      }
      nodata={<div>{t('table.no_data')}</div>}
    />
  );
};
```

**Rules:**
- Column definitions use `ColumnDef<T>[]` from TanStack Table
- All header text must use `t()` for translation
- Pagination state lives in the feature's Zustand store (not a separate hook)
- Client-side sorting is done in `useMemo` before passing to `DataTable`

---

## 17. Dialog / Modal Pattern

Dialog open/close state is managed in the **feature's Zustand store**.

```typescript
// In store
export interface OrderListState {
  isDialogOpen: boolean;
  editItem: OrderItem | null;
}
export type OrderListActions = {
  setDialogOpen: (open: boolean) => void;
  setEditItem: (item: OrderItem | null) => void;
};

// In component
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/Dialog';

const OrderDialog: React.FC = () => {
  const { isDialogOpen, editItem, setDialogOpen, setEditItem } = useOrderListStore();

  const handleClose = () => {
    setDialogOpen(false);
    setEditItem(null);
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={(val) => !val && handleClose()}>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{editItem ? t('dialog.edit_title') : t('dialog.create_title')}</DialogTitle>
        </DialogHeader>
        <OrderForm onClose={handleClose} />
      </DialogContent>
    </Dialog>
  );
};
```

**Rules:**
- Open/close state goes in the feature store (not local useState)
- `editItem` / `selectedItem` also in the store for edit-mode dialogs
- Always reset state on close (`setEditItem(null)`)
- Feature-specific dialogs live in the feature's `/components` — never in `src/components/shared/`

---

## 18. Toast / Notification Pattern

Use the `useToast` hook (wraps Sonner) for all user notifications.

```typescript
import useToast from '@/hooks/useToast';

const OrderForm: React.FC = () => {
  const { actions: toastActions } = useToast();
  const [t] = useTranslation('order');

  const mutation = useOrderMutation({
    onSuccess: () => {
      toastActions.success(t('snackbar.create.success'));
      queryClient.invalidateQueries({ queryKey: ORDER_LIST_QUERY_KEY });
      handleClose();
    },
    onError: () => {
      toastActions.error(t('snackbar.create.error'));
    },
  });
};
```

**Available actions:**
- `toastActions.success(message, description?)` — green success toast
- `toastActions.error(message, description?)` — red error toast
- `toastActions.warning(message, description?)` — yellow warning toast
- `toastActions.info(message, description?)` — blue info toast

**Rules:**
- Always use translated strings (`t('snackbar.xxx')`) for toast messages
- Toast messages must be defined in the feature's locale files under the `"snackbar"` key

---

## 19. Form Field Binding (TanStack Form)

The `useForm` hook returns a TanStack Form instance. Bind fields using the `form.Field` render prop pattern.

```tsx
<form.Field name="name">
  {(field: any) => (
    <div>
      <InputLabel required>{t('input.label.name')}</InputLabel>
      <Input
        value={field.state.value || ''}
        onChange={(e) => field.handleChange(e.target.value)}
        placeholder={t('input.placeholder.name')}
      />
      {field.state.meta.errors?.length > 0 && (
        <InlineError message={field.state.meta.errors[0]?.message} />
      )}
    </div>
  )}
</form.Field>

{/* Select field */}
<form.Field name="categoryId">
  {(field: any) => (
    <div>
      <InputLabel required>{t('input.label.category')}</InputLabel>
      <Select
        value={field.state.value?.toString() || ''}
        onValueChange={(value) => field.handleChange(value ? Number(value) : null)}
      >
        <SelectTrigger><SelectValue placeholder={t('input.placeholder.category')} /></SelectTrigger>
        <SelectContent>
          {categories.map((c) => (
            <SelectItem key={c.id} value={c.id.toString()}>{c.name}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      {field.state.meta.errors?.length > 0 && (
        <InlineError message={field.state.meta.errors[0]?.message} />
      )}
    </div>
  )}
</form.Field>
```

**Programmatic field updates:**
```typescript
form.setFieldValue('categoryId', null);  // reset dependent field
form.setFieldValue('name', prefilled);   // set value externally
```

---

## 20. Loading States

### Skeleton

Use `<Skeleton>` from `src/components/ui/Skeleton.tsx` for content placeholders:

```tsx
import { Skeleton } from '@/components/ui/Skeleton';

{isLoading ? (
  <div className="flex flex-col gap-2">
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-3/4" />
  </div>
) : (
  <Content />
)}
```

### Spinner

Use `<LoadingSpin>` for inline or centered loading indicators:

```tsx
import { LoadingSpin } from '@/components/ui/LoadingSpin';

<LoadingSpin className="w-8 h-8" />
```

### Full page loading

Use `<LoadingScreen>` for initial page loads:

```tsx
import { LoadingScreen } from '@/components/ui/LoadingScreen';

<LoadingScreen loadingText="Loading..." />
```

---

## 21. Environment / Config

All environment variables are centralized in `src/config/env.ts`. All env vars must start with `NEXT_PUBLIC_` (client-side only).

```typescript
import { env } from '@config/env';

// ✅ correct
const apiUrl = env.apiBaseUrl;

// ❌ wrong — never access process.env directly in components/hooks
const apiUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
```

---

## 22. Assets — Icons & Images

### Icons

Icons are React components in `src/assets/icons/`:

```tsx
import { IconCirclePlus } from '@assets/icons/CirclePlus';

<Button><IconCirclePlus /> Add Item</Button>
```

### Images

Images use Next.js static imports:

```tsx
import loginBg from '@assets/images/login-bg.jpg';

<img src={loginBg.src} alt="Background" />
```

---

## 23. Step-by-Step Workflow for New Feature

Follow these steps **in order**.

### Step 1: Plan & Estimate
- Analyze the feature requirements
- List all sections/components the screen will need
- List all hooks needed (store, query, mutation, form, urlState)
- List all types needed

### Step 2: Create UI Layout (Plain Layout First)
- Create the screen file in `/screens` with plain layout structure
- Divide the screen into sections — each section becomes a component placeholder
- Wrap with `StoreProvider`

### Step 3: Create Components
- Create each section component in `/components`
- Use placeholder content initially

### Step 4: Create Store
- Create the context-based Zustand store in `/hooks`
- Include pagination state (`page`, `pageSize`) and dialog state if needed

### Step 5: Define Types
- Create all TypeScript types, interfaces, and enums in `/types/index.ts`

### Step 6: Create Service
- Create the service class in `src/services/`
- Register it in `ServicesProvider`

### Step 7: Create Hooks
- Query hooks for GET API calls
- Mutation hooks for POST/PATCH/DELETE API calls
- Form hooks for form validation and submission
- URL state hooks for query string management

### Step 8: Wire Everything Together
- Connect hooks to components
- Add toast notifications for success/error
- Add role-based access gating at screen level

### Step 9: UI Cosmetic
- Apply proper styling, CSS, and design
- Use Tailwind `className` exclusively
- All UI components from `src/components/ui/`

### Step 10: Translations
- Add all text to `locales/en.json` and `locales/th.json`
- Replace all hardcoded strings with `t('key')` calls
- Register namespace in `src/i18n/index.ts`

### Step 11: Barrel Export
- Create/update `index.ts` to export the screen and translations

---

## 24. General Rules — DO NOT

1. **No hardcoded strings** — all user-facing text must use `useTranslation`
2. **No inline API paths** — all paths must be static class methods in the service
3. **No path reuse** — every service method gets its own static path method
4. **Components are PascalCase** — both file names and exports
5. **Hooks are shared** — any component in the feature can use any hook from the same feature
6. **Store is context-based** — always use the `createContext` + `StoreProvider` pattern
7. **Screen wraps with StoreProvider only when needed** — only add `StoreProvider` wrapping if the feature has shared state across components
8. **Types live in `/types/index.ts`** — feature-specific types, not scattered across files
9. **No `'use client'` directive** — this project uses Pages Router which is fully client-side
10. **Barrel export** — every feature must have an `index.ts` that exports screen + translations
11. **Divide large features** — if a feature is too large for one prompt, plan first, divide into steps
12. **No server-side code** — never use `getServerSideProps`, `getStaticProps`, `getStaticPaths`, or any server-only Next.js APIs
13. **Page files are thin shells** — only renders `<Head>`, the feature Screen, and sets `getLayout`
14. **Authentication is global** — do not handle auth redirects inside features
15. **Tailwind only for styling** — no inline `style` props, no MUI `sx`, no CSS Modules
16. **Use `src/components/ui/` for all UI primitives** — never import from MUI, Ant Design, or any other component library
17. **New UI components must be shadcn/ui based** — use Radix UI primitives + Tailwind
18. **Global design tokens in `globals.css`** — any color, shadow, font size used across the app must be defined as a CSS variable
19. **Shared components must contain logic** — thin UI wrappers do not belong in `src/components/shared/`
20. **Feature-specific dialogs stay in the feature** — only generic, prop-driven dialogs in `src/components/shared/`
21. **`src/components/shared/` is JSX only** — no hooks or utilities
22. **Layouts are structure only** — no feature-specific visuals or hardcoded text
23. **Feature-specific layout content uses slot props** — expose `ReactNode` props
24. **Cross-feature hooks go in `src/hooks/`** — feature hooks in the feature's `/hooks/` folder
25. **Role-based access is feature-level** — apply inside the feature's `Container`, not in page files or layouts
26. **Error and loading states are feature-level** — handle inside features using hook return values
27. **All navigation must use `resolveApplicationPath`** — never pass raw route strings
28. **All formatting must use `src/libs/utils/formatters/`** — never write inline formatting
29. **All env vars via `env` config** — never access `process.env` directly in components/hooks
30. **Toast messages must be translated** — always use `t('snackbar.xxx')` not raw strings
31. **Dialog state in Zustand store** — not local `useState` for feature dialogs
32. **Service registration required** — every new service must be added to `ServicesProvider` type + instantiation + context value
33. **i18n registration required** — every new feature's translations must be imported and added to `src/i18n/index.ts`
34. **API error handling via typed classes** — use `instanceof` checks, never raw status code checks