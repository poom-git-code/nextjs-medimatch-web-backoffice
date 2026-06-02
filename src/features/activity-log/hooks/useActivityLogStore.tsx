import React, { createContext } from "react";
import { createStore, useStore } from "zustand";
import useFactoryRef from "@libs/hooks/useFactoryRef";

export type SortOrder = "asc" | "desc";

export interface ActivityLogState {
  actionTypeFilter: string;
  dateRange: { start: string; end: string };
  sortBy: string;
  sortOrder: SortOrder;
  page: number;
  pageLimit: number;
}

const DEFAULT_INITIAL_STATE: ActivityLogState = {
  actionTypeFilter: "all",
  dateRange: { start: "", end: "" },
  sortBy: "createdAt",
  sortOrder: "desc",
  page: 1,
  pageLimit: 10,
};

export type ActivityLogActions = {
  setActionTypeFilter: (actionType: string) => void;
  setDateRange: (range: { start: string; end: string }) => void;
  setSortBy: (sortBy: string) => void;
  setSortOrder: (sortOrder: SortOrder) => void;
  setPage: (page: number) => void;
  setPageLimit: (pageLimit: number) => void;
};

export type ActivityLogStore = ActivityLogState & ActivityLogActions;

const useActivityLogStoreInternal = createStore<ActivityLogStore>()((set) => ({
  ...DEFAULT_INITIAL_STATE,
  setActionTypeFilter: (actionTypeFilter) => set({ actionTypeFilter, page: 1 }),
  setDateRange: (dateRange) => set({ dateRange, page: 1 }),
  setSortBy: (sortBy) => set({ sortBy, page: 1 }),
  setSortOrder: (sortOrder) => set({ sortOrder, page: 1 }),
  setPage: (page) => set({ page }),
  setPageLimit: (pageLimit) => set({ pageLimit, page: 1 }),
}));

export const ActivityLogStoreContext = createContext<typeof useActivityLogStoreInternal | null>(null);

export const ActivityLogStoreProvider = ({ children }: { children: React.ReactNode }) => {
  const store = useFactoryRef(() => useActivityLogStoreInternal);
  return (
    <ActivityLogStoreContext.Provider value={store}>
      {children}
    </ActivityLogStoreContext.Provider>
  );
};

export const useActivityLogStore = () => {
  const value = React.useContext(ActivityLogStoreContext);
  if (value === undefined || value === null) {
    throw new Error("useActivityLogStore must be used within ActivityLogStoreProvider");
  }
  return useStore(value);
};
