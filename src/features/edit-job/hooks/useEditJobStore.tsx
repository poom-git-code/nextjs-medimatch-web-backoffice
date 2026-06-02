import React, { createContext } from "react";
import { createStore, useStore } from "zustand";
import useFactoryRef from "@libs/hooks/useFactoryRef";
import { EditJobFormValues } from "./useEditJobForm";
import { JobDtail } from "@features/request-detail/types";

// State
export interface EditJobState {
	openReviewDialog: boolean;
	form: EditJobFormValues;
	jobDetail: JobDtail | null;
}

// Initial State
const DEFAULT_INITIAL_STATE: EditJobState = {
	openReviewDialog: false,
	form: {} as EditJobFormValues,
	jobDetail: null,
};

// Actions
export type EditJobActions = {
	setOpenReviewDialog: (value: boolean) => void;
	setForm: (value: EditJobFormValues) => void;
	setJobDetail: (value: JobDtail | null) => void;
};

export type EditJobStore = EditJobState & EditJobActions;

const useEditJobStoreInternal = createStore<EditJobStore>()((set) => ({
	...DEFAULT_INITIAL_STATE,
	setOpenReviewDialog: (value: boolean) => set({ openReviewDialog: value }),
	setForm: (value: EditJobFormValues) => set({ form: value }),
	setJobDetail: (value: JobDtail | null) => set({ jobDetail: value }),
}));

export const EditJobStoreContext = createContext<typeof useEditJobStoreInternal | null>(null);

export const EditJobStoreProvider = ({ children }: { children: React.ReactNode }) => {
	const store = useFactoryRef(() => useEditJobStoreInternal);

	return <EditJobStoreContext.Provider value={store}>{children}</EditJobStoreContext.Provider>;
};

export const useEditJobStore = () => {
	const value = React.useContext(EditJobStoreContext);
	if (value === undefined || value === null) {
		throw new Error(
			`useEditJobStore must be used within a Provider: ${EditJobStoreContext.displayName}`,
		);
	}
	return useStore(value);
};
