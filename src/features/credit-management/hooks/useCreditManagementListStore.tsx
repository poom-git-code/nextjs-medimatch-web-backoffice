"use client";

import React, { createContext } from "react";
import { createStore, useStore } from "zustand";
import useFactoryRef from "@libs/hooks/useFactoryRef";
import { PackageType } from "@shared/types/packageType";
import { GetPackageLogsResponse } from "@services/packageLogService";

export interface CreditManagementListState {
	packageLopData: GetPackageLogsResponse[];
	actionTabBar: string;
	page: number;
	pageLimit: number;
	searchPackage: string;
	anchorEl?: HTMLElement | null;
	jobTypes: { partTime: boolean; fullTime: boolean };
	JobTypeName: PackageType;
	departmentsId?: string;
}

const DEFAULT_INITIAL_STATE: CreditManagementListState = {
	packageLopData: [],
	actionTabBar: "active",
	page: 1,
	pageLimit: 10,
	searchPackage: "",
	anchorEl: null,
	jobTypes: { partTime: false, fullTime: false },
	JobTypeName: "",
	departmentsId: "",
};

export type CreditManagementListActions = {
	setActionTabBar: (actionTabBar: string) => void;
	setPage: (page: number) => void;
	setPageLimit: (pageLimit: number) => void;
	setSearchPackage: (searchPackage: string) => void;
	setAnchorEl: (anchorEl: HTMLElement | null) => void;
	setJobTypes: (jobTypes: { partTime: boolean; fullTime: boolean }) => void;
	setDepartmentsId: (departmentsId: string) => void;
	setJobTypeName: (JobTypeName: PackageType) => void;
	setPackageLopData: (packageLopData: GetPackageLogsResponse[]) => void;
};

export type CreditManagementListStore = CreditManagementListState & CreditManagementListActions;

const useCreditManagementListStoreInternal = createStore<CreditManagementListStore>()(
	(set) => ({
		...DEFAULT_INITIAL_STATE,
		setActionTabBar: (actionTabBar) => set({ actionTabBar, page: 1 }),
		setPage: (page) => set({ page }),
		setPageLimit: (pageLimit) => set({ pageLimit }),
		setSearchPackage: (searchPackage) => set({ searchPackage }),
		setAnchorEl: (anchorEl) => set({ anchorEl }),
		setJobTypes: (jobTypes) => set({ jobTypes }),
		setDepartmentsId: (departmentsId) => set({ departmentsId }),
		setJobTypeName: (JobTypeName) => set({ JobTypeName }),
		setPackageLopData: (packageLopData) => set({ packageLopData }),
	}),
);

export const PackageListStoreContext = createContext<
	typeof useCreditManagementListStoreInternal | null
>(null);

export const CreditManagementListStoreProvider = ({ children }: { children: React.ReactNode }) => {
	const store = useFactoryRef(() => useCreditManagementListStoreInternal);
	return (
		<PackageListStoreContext.Provider value={store}>{children}</PackageListStoreContext.Provider>
	);
};

export const useCreditManagementListStore = () => {
	const value = React.useContext(PackageListStoreContext);
	if (value === undefined || value === null) {
		throw new Error(
			`useCreditManagementListStore must be used within a Provider: ${PackageListStoreContext.displayName}`,
		);
	}
	return useStore(value);
};
