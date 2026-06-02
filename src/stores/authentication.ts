import { create } from "zustand";

export type AuthenticationState = {
	accessToken: string | null;
	refreshToken: string | null;
};

export type AuthenticationActions = {
	setAccessToken: (payload: { accessToken: string }) => void;
	setRefreshToken: (payload: { refreshToken: string }) => void;
	clear: () => void;
};

export type AuthenticationStore = AuthenticationState & AuthenticationActions;

const DEFAULT_INITIAL_STATE: AuthenticationState = {
	accessToken: null,
	refreshToken: null,
};

export const useAuthenticationStore = create<AuthenticationStore>()((set) => ({
	...DEFAULT_INITIAL_STATE,
	setAccessToken: (payload) => {
		set((s) => ({ ...s, accessToken: payload.accessToken }));
	},
	setRefreshToken: (payload) => {
		set((s) => ({ ...s, refreshToken: payload.refreshToken }));
	},
	clear: () => {
		set(DEFAULT_INITIAL_STATE);
	},
}));
