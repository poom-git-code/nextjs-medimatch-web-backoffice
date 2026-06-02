import React, { createContext } from "react";
import { createStore, useStore } from "zustand";
import useFactoryRef from "@libs/hooks/useFactoryRef";
import { DialogValues, JobDetail, JobDetailMode } from "../types";
import { PackagesAvailableResponse } from "@services/packageService";

// State
export interface JobDetailState {
	mode: JobDetailMode;
	form: DialogValues;
	jobDetail: JobDetail;
	modelApproveOpen: boolean;
	modelRejectOpen: boolean;
	modelEditHistoryOpen: boolean;
	package: PackagesAvailableResponse;
}

// Initial State
const DEFAULT_INITIAL_STATE: JobDetailState = {
	mode: "view",
	form: {} as DialogValues,
	jobDetail: {} as JobDetail,
	modelApproveOpen: false,
	modelRejectOpen: false,
	modelEditHistoryOpen: false,
	package: {} as PackagesAvailableResponse,
};

// Actions
export type JobDetailActions = {
	setMode: (value: JobDetailMode) => void;
	setForm: (value: DialogValues) => void;
	setJobDetail: (value: JobDetail) => void;
	setModelApproveOpen: (value: boolean) => void;
	setModelRejectOpen: (value: boolean) => void;
	setModelEditHistoryOpen: (value: boolean) => void;
	setPackage: (value: PackagesAvailableResponse) => void;
};

export type JobDetailStore = JobDetailState & JobDetailActions;

const useJobDetailStoreInternal = createStore<JobDetailStore>()((set) => ({
	...DEFAULT_INITIAL_STATE,
	setMode: (value: JobDetailMode) => set({ mode: value }),
	setForm: (value: DialogValues) => set({ form: value }),
	setJobDetail: (value: JobDetail) => set({ jobDetail: value }),
	setModelApproveOpen: (value: boolean) => set({ modelApproveOpen: value }),
	setModelRejectOpen: (value: boolean) => set({ modelRejectOpen: value }),
	setModelEditHistoryOpen: (value: boolean) => set({ modelEditHistoryOpen: value }),
	setPackage: (value: PackagesAvailableResponse) => set({ package: value }),
}));

export const JobDetailStoreContext = createContext<typeof useJobDetailStoreInternal | null>(null);

export const JobDetailStoreProvider = ({ children }: { children: React.ReactNode }) => {
	const store = useFactoryRef(() => useJobDetailStoreInternal);

	return (
		<JobDetailStoreContext.Provider value={store}>{children}</JobDetailStoreContext.Provider>
	);
};

export const useJobDetailStore = () => {
	const value = React.useContext(JobDetailStoreContext);
	if (value === undefined || value === null) {
		throw new Error(
			`useJobDetailStore must be used within a Provider: ${JobDetailStoreContext.displayName}`,
		);
	}
	return useStore(value);
};
