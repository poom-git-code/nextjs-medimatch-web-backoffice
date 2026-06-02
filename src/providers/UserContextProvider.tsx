import { useUserContextStore, UserRole } from "@stores/userContext";
import { ActionableHook } from "@shared/types/hook";
import { createContext, ReactNode, useEffect, useMemo, useRef, useCallback } from "react";
import { useRouter } from "next/router";
import { useKeycloak } from "./KeycloakProvider";
import { useServices } from "@hooks/useServices";
import { Roles } from "@shared/types/roles";
import { env } from "@config/env";

export type UserContextValue = ActionableHook<
	{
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
	},
	{
		refresh: () => void;
	}
>;
export const UserContext = createContext<UserContextValue | null>(null);

type UserContextProviderProps = {
	readonly children: ReactNode;
	readonly onError?: (error: Error | undefined) => void;
};

export function UserContextProvider({ children, onError }: UserContextProviderProps) {
	const store = useUserContextStore();
	const { authenticated } = useKeycloak();
	const { authenticationService } = useServices();
	const router = useRouter();

	// Use ref to avoid store in dependencies
	const storeRef = useRef(store);
	storeRef.current = store;

	// Create fetchUserData as useCallback so it can be reused by both useEffect and refresh
	const fetchUserData = useCallback(async () => {
		if (!authenticated || router.pathname === "/403") {
			storeRef.current.setUserContext({ isReady: false, isLoading: false });
			return;
		}

		try {
			storeRef.current.setUserContext({ isLoading: true });

			// Call /me API to get user data from backend
			const userData = await authenticationService.me();

			console.log("User data from API /me:", userData);

			// Convert userId from number to string
			const userId = userData.userId.toString();

			// departmentIds not available from API, use empty array
			const departmentIds: number[] = [];

			// Set user context from API response
			storeRef.current.setUserContext({
				userId,
				username: userData.username,
				role: {
					id: userData.role.id,
					name: userData.role.name as Roles,
				},
				facilityId: userData.facilityId ?? null,
				facilityName: userData.facilityName || null,
				departmentIds,
				firstName: userData.firstname,
				lastName: userData.lastname,
				email: userData.email,
				profileImage: userData.profileImage || null,
				isReady: true,
				isLoading: false,
			});
		} catch (error: any) {
			const status = error?.response?.status || error?.status || error?.statusCode;

			if (status === 403) {
				const response = (error as { response: Response }).response;
				if (response?.status === 403) {
					storeRef.current.setUserContext({ isReady: false, isLoading: false });
					router.replace(`${env.portalWebUrl}403/medimatch`);
					return;
				}
			}

			console.error("Failed to fetch user data from API /me:", error);
			onError?.(error as Error);
			storeRef.current.setUserContext({ isReady: false, isLoading: false });
		}
	}, [authenticated, authenticationService, onError]);

	useEffect(() => {
		fetchUserData();
	}, [fetchUserData]);

	const refresh = useCallback(() => {
		// Re-fetch user data from API /me
		fetchUserData();
	}, [fetchUserData]);

	const contextValue = useMemo(
		() => ({
			state: {
				isReady: store.isReady,
				isLoading: store.isLoading,
				userId: store.userId,
				username: store.username,
				role: store.role,
				facilityId: store.facilityId,
				facilityName: store.facilityName,
				departmentIds: store.departmentIds,
				firstName: store.firstName,
				lastName: store.lastName,
				email: store.email,
				profileImage: store.profileImage,
			},
			actions: {
				refresh,
			},
		}),
		[
			store.isReady,
			store.isLoading,
			store.userId,
			store.username,
			store.role,
			store.facilityId,
			store.facilityName,
			store.departmentIds,
			store.firstName,
			store.lastName,
			store.email,
			store.profileImage,
			refresh,
		],
	);

	return <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>;
}
