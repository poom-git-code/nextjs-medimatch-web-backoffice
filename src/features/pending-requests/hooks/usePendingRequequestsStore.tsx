"use client";

import React, { createContext } from "react";
import { createStore, useStore } from "zustand";
import useFactoryRef from "@libs/hooks/useFactoryRef";
import { PackageType } from "@shared/types/packageType";
import { PendingApprovalJobsResponse } from "@services/jobService";

// State
export interface PendingRequequestsState {
	anchorEl?: HTMLElement | null;
	jobTypes: { partTime: boolean; fullTime: boolean };
	JobTypeName: PackageType;
	departmentsId?: string;
	searchJob: string;
	page: number;
	pageLimit: number;
	date: { start: string; end: string };
	pendingRequestsLength: number;
	modelApproveOpen: boolean;
	modelRejectOpen: boolean;
	jobTabel: PendingApprovalJobsResponse | undefined;
}

// Initial State
const DEFAULT_INITIAL_STATE: PendingRequequestsState = {
	anchorEl: null,
	jobTypes: { partTime: false, fullTime: false },
	JobTypeName: "",
	departmentsId: "",
	searchJob: "",
	page: 1,
	pageLimit: 10,
	date: { start: "", end: "" },
	pendingRequestsLength: 0,
	modelApproveOpen: false,
	modelRejectOpen: false,
	jobTabel: {} as PendingApprovalJobsResponse,
};

export type PendingRequequestsActions = {
	setAnchorEl: (anchorEl: HTMLElement | null) => void;
	setJobTypes: (jobTypes: { partTime: boolean; fullTime: boolean }) => void;
	setDepartmentsId: (departmentsId: string) => void;
	setJobTypeName: (JobTypeName: PackageType) => void;
	setSearchJob: (searchJob: string) => void;
	setPage: (page: number) => void;
	setPageLimit: (pageLimit: number) => void;
	setDate: (date: { start: string; end: string }) => void;
	setPendingRequestsLength: (pendingRequestsLength: number) => void;
	setModelApproveOpen: (modelApproveOpen: boolean) => void;
	setModelRejectOpen: (modelRejectOpen: boolean) => void;
	setJobTabel: (jobTabel: PendingApprovalJobsResponse | undefined) => void;
};

export type PendingRequequestsStore = PendingRequequestsState & PendingRequequestsActions;

const usePendingRequequestsStoreInternal = createStore<PendingRequequestsStore>()((set, get) => ({
	...DEFAULT_INITIAL_STATE,
	setAnchorEl: (anchorEl: HTMLElement | null) => set({ anchorEl }),
	setJobTypes: (jobTypes: { partTime: boolean; fullTime: boolean }) => set({ jobTypes }),
	setDepartmentsId: (departmentsId: string) => set({ departmentsId }),
	setJobTypeName: (JobTypeName: PackageType) => set({ JobTypeName }),
	setSearchJob: (searchJob: string) => set({ searchJob }),
	setPage: (page: number) => set({ page }),
	setPageLimit: (pageLimit: number) => set({ pageLimit }),
	setDate: (date: { start: string; end: string }) => set({ date }),
	setPendingRequestsLength: (pendingRequestsLength: number) => set({ pendingRequestsLength }),
	setModelApproveOpen: (modelApproveOpen: boolean) => set({ modelApproveOpen }),
	setModelRejectOpen: (modelRejectOpen: boolean) => set({ modelRejectOpen }),
	setJobTabel: (jobTabel: PendingApprovalJobsResponse | undefined) => set({ jobTabel }),
}));

export const PendingRequequestsStoreContext = createContext<
	typeof usePendingRequequestsStoreInternal | null
>(null);
export const PendingRequequestsStoreProvider = ({ children }: { children: React.ReactNode }) => {
	const store = useFactoryRef(() => usePendingRequequestsStoreInternal);

	return (
		<PendingRequequestsStoreContext.Provider value={store}>
			{children}
		</PendingRequequestsStoreContext.Provider>
	);
};

export const usePendingRequequestsStore = () => {
	const value = React.useContext(PendingRequequestsStoreContext);
	if (value === undefined || value === null) {
		throw new Error(
			`usePendingRequequestsStore must be used within a Provider: ${PendingRequequestsStoreContext.displayName}`,
		);
	}
	return useStore(value);
};
