import React, { createContext } from "react";
import { createStore, useStore } from "zustand";
import useFactoryRef from "@libs/hooks/useFactoryRef";
import { PackagesAvailableResponse } from "@services/packageService";

export type SortOrder = "asc" | "desc";

// State
export interface JobListState {
	// Filters
	searchJob: string;
	statusFilter: string;
	jobTypeFilter: string;
	departmentId: number;
	// Sort (TR-004)
	sortBy: string;
	sortOrder: SortOrder;
	// Pagination
	page: number;
	pageLimit: number;
	// Create Job modal
	openModel: boolean;
	facilityPackages: PackagesAvailableResponse | null;
	packageId: number | undefined;
	jobTypeName: "FULLTIME" | "PARTTIME" | "";
}

// Initial State
const DEFAULT_INITIAL_STATE: JobListState = {
	searchJob: "",
	statusFilter: "all",
	jobTypeFilter: "all",
	departmentId: 0,
	sortBy: "created_at",
	sortOrder: "desc",
	page: 1,
	pageLimit: 10,
	openModel: false,
	facilityPackages: null,
	packageId: undefined,
	jobTypeName: "PARTTIME",
};

// Actions
export type JobListActions = {
	setSearchJob: (searchJob: string) => void;
	setStatusFilter: (status: string) => void;
	setJobTypeFilter: (jobType: string) => void;
	setDepartmentId: (departmentId: number) => void;
	setSortBy: (sortBy: string) => void;
	setSortOrder: (sortOrder: SortOrder) => void;
	setPage: (page: number) => void;
	setPageLimit: (pageLimit: number) => void;
	setOpenModel: (open: boolean) => void;
	setFacilityPackages: (facilityPackages: PackagesAvailableResponse | null) => void;
	setPackageId: (packageId: number | undefined) => void;
	setJobTypeName: (jobTypeName: "FULLTIME" | "PARTTIME" | "") => void;
};

export type JobListStore = JobListState & JobListActions;

const useJobListStoreInternal = createStore<JobListStore>()((set) => ({
	...DEFAULT_INITIAL_STATE,
	setSearchJob: (searchJob: string) => set({ searchJob, page: 1 }),
	setStatusFilter: (statusFilter: string) => set({ statusFilter, page: 1 }),
	setJobTypeFilter: (jobTypeFilter: string) => set({ jobTypeFilter, page: 1 }),
	setDepartmentId: (departmentId: number) => set({ departmentId, page: 1 }),
	setSortBy: (sortBy: string) => set({ sortBy, page: 1 }),
	setSortOrder: (sortOrder: SortOrder) => set({ sortOrder, page: 1 }),
	setPage: (page: number) => set({ page }),
	setPageLimit: (pageLimit: number) => set({ pageLimit, page: 1 }),
	setOpenModel: (open: boolean) => set({ openModel: open }),
	setFacilityPackages: (facilityPackages: PackagesAvailableResponse | null) =>
		set({ facilityPackages }),
	setPackageId: (packageId: number | undefined) => set({ packageId }),
	setJobTypeName: (jobTypeName: "FULLTIME" | "PARTTIME" | "") => set({ jobTypeName }),
}));

export const JobListStoreContext = createContext<typeof useJobListStoreInternal | null>(null);

export const JobListStoreProvider = ({ children }: { children: React.ReactNode }) => {
	const store = useFactoryRef(() => useJobListStoreInternal);
	return <JobListStoreContext.Provider value={store}>{children}</JobListStoreContext.Provider>;
};

export const useJobListStore = () => {
	const value = React.useContext(JobListStoreContext);
	if (value === undefined || value === null) {
		throw new Error("useJobListStore must be used within a JobListStoreProvider");
	}
	return useStore(value);
};
