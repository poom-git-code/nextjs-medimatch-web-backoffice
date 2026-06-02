import React, { createContext } from "react";
import { createStore, useStore } from "zustand";
import useFactoryRef from "@libs/hooks/useFactoryRef";
import { DialogValues, JobDtail } from "../types";
import { PackagesAvailableResponse } from "@services/packageService";

// State
export interface RequestDetailState {
	form: DialogValues;
	jobDetail: JobDtail;
	modelApproveOpen: boolean;
	modelRejectOpen: boolean;
	package: PackagesAvailableResponse;
}

// Initial State
const DEFAULT_INITIAL_STATE: RequestDetailState = {
	form: {} as DialogValues,
	jobDetail: {} as JobDtail,
	modelApproveOpen: false,
	modelRejectOpen: false,
	package: {} as PackagesAvailableResponse,
};

// Actions
export type RequestDetailActions = {
	setForm: (value: DialogValues) => void;
	setJobDetail: (value: JobDtail) => void;
	setModelApproveOpen: (value: boolean) => void;
	setModelRejectOpen: (value: boolean) => void;
	setPackage: (value: PackagesAvailableResponse) => void;
};

export type RequestDetailStore = RequestDetailState & RequestDetailActions;

const useRequestDetailStoreInternal = createStore<RequestDetailStore>()((set, get) => ({
	...DEFAULT_INITIAL_STATE,
	setForm: (value: DialogValues) => set({ form: value }),
	setJobDetail: (value: JobDtail) => set({ jobDetail: value }),
	setModelApproveOpen: (value: boolean) => set({ modelApproveOpen: value }),
	setModelRejectOpen: (value: boolean) => set({ modelRejectOpen: value }),
	setPackage: (value: PackagesAvailableResponse) => set({ package: value }),
}));

export const RequestDetailStoreContext = createContext<typeof useRequestDetailStoreInternal | null>(null);

export const RequestDetailStoreProvider = ({ children }: { children: React.ReactNode }) => {
	const store = useFactoryRef(() => useRequestDetailStoreInternal);

	return (
		<RequestDetailStoreContext.Provider value={store}>{children}</RequestDetailStoreContext.Provider>
	);
};

export const useRequestDetailStore = () => {
	const value = React.useContext(RequestDetailStoreContext);
	if (value === undefined || value === null) {
		throw new Error(
			`useRequestDetailStore must be used within a Provider: ${RequestDetailStoreContext.displayName}`,
		);
	}
	return useStore(value);
};
