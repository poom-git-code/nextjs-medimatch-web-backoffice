import { useState, useEffect, useCallback, useMemo } from "react";

import { useRouter } from "next/navigation";
import { useUserContextStore } from "@stores/userContext";
import { Roles } from "@shared/types/roles";

export function useRequireRoles(roles: Roles[], froceRedirect: boolean = true) {
	const router = useRouter();
	const userContextStore = useUserContextStore();
	const [isAllowed, setIsAllowed] = useState<boolean>(false);

	const assumeRole = useMemo<Roles | null>(() => {
		// Check if role exists (not null)
		if (!userContextStore.role) {
			return null;
		}

		const role = userContextStore.role?.name;
		
		// If role is not in Roles enum, assume SUPERVISOR
		if (!Object.values(Roles).includes(role)) {
			return Roles.SUPERVISOR;
		}
		
		return role;
	}, [userContextStore.role]);

	useEffect(() => {
		// If no role yet, not allowed
		if (!assumeRole) {
			setIsAllowed(false);
			return;
		}

		const allow = roles.includes(assumeRole);
		if (allow) {
			setIsAllowed(true);
			return;
		}

		if (froceRedirect) {
			router.replace("/not-found");
		}
	}, [assumeRole, froceRedirect, roles, router]);

	const AuthorizedWrapper = useCallback(
		({ children, fallback }: { children: React.ReactNode; fallback?: React.ReactNode }) => {
			if (isAllowed) return children;
			return fallback;
		},
		[isAllowed],
	);

	return { AuthorizedWrapper, isAllowed };
}
