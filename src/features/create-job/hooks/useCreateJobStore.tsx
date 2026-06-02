"use client";

import React, { createContext } from "react";
import { createStore, useStore } from "zustand";
import useFactoryRef from "@libs/hooks/useFactoryRef";
import { GetMedimatchBackofficePartTimePackageDetailResponse } from "@services/jobService";
import { CreateFormValues } from "./useCreateJobForm";

// State
export interface CreateJobState {
	packagePartTime: GetMedimatchBackofficePartTimePackageDetailResponse | null;
	openReviewDialog: boolean;
	form: CreateFormValues;
}

// Initial State
const DEFAULT_INITIAL_STATE: CreateJobState = {
	packagePartTime: null,
	openReviewDialog: false,
	form: {} as CreateFormValues,
};

export type CreateJobActions = {
	setPackagePartTime: (
		packagePartTime: GetMedimatchBackofficePartTimePackageDetailResponse | null,
	) => void;
	setOpenReviewDialog: (value: boolean) => void;
	setForm: (value: CreateFormValues) => void;
};

export type CreateJobStore = CreateJobState & CreateJobActions;

const useCreateJobStoreInternal = createStore<CreateJobStore>()((set) => ({
	...DEFAULT_INITIAL_STATE,
	setPackagePartTime: (
		packagePartTime: GetMedimatchBackofficePartTimePackageDetailResponse | null,
	) => set({ packagePartTime }),
	setOpenReviewDialog: (value: boolean) => set({ openReviewDialog: value }),
	setForm: (value: CreateFormValues) => set({ form: value }),
}));

export const CreateJobStoreContext = createContext<typeof useCreateJobStoreInternal | null>(null);
export const CreateJobStoreProvider = ({ children }: { children: React.ReactNode }) => {
	const store = useFactoryRef(() => useCreateJobStoreInternal);

	return <CreateJobStoreContext.Provider value={store}>{children}</CreateJobStoreContext.Provider>;
};

export const useCreateJobStore = () => {
	const value = React.useContext(CreateJobStoreContext);
	if (value === undefined || value === null) {
		throw new Error(
			`useCreateJobStore must be used within a Provider: ${CreateJobStoreContext.displayName}`,
		);
	}
	return useStore(value);
};
