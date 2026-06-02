import { Roles } from "@shared/types/roles";
import { create } from "zustand";

export type UserRole = {
	id: number;
	name: Roles;
};

export type UserContextState = {
	isReady: boolean;
	isLoading: boolean;
	userId: string | null;
	username: string;
	role: UserRole | null;
	facilityId: number | null;
	facilityName: string | null;
	departmentIds: number[];
	firstName: string;
	lastName: string;
	email: string;
	profileImage: string | null;
};

export type UserContextActions = {
	setUserContext: (payload: Partial<UserContextState>) => void;
	clear: () => void;
};

export type UserContextStore = UserContextState & UserContextActions;

const DEFAULT_INITIAL_STATE: UserContextState = {
	isReady: false,
	isLoading: false,
	userId: null,
	username: "",
	role: null,
	facilityId: null,
	facilityName: null,
	departmentIds: [],
	firstName: "",
	lastName: "",
	email: "",
	profileImage: null,
};

export const useUserContextStore = create<UserContextStore>()((set) => ({
	...DEFAULT_INITIAL_STATE,
	setUserContext: (payload) => {
		set((s) => ({ ...s, ...payload }));
	},
	clear: () => {
		set(DEFAULT_INITIAL_STATE);
	},
}));
