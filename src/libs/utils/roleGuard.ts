import { USER_ROLES } from "@shared/types/role";

export function hasRole(userRole: string | undefined, allowedRoles: string[]): boolean {
	if (!userRole) return false;
	return allowedRoles.includes(userRole);
}

export function isSuperAdmin(userRole: string | undefined): boolean {
	return userRole === USER_ROLES.SUPER_ADMIN;
}

export function isAdmin(userRole: string | undefined): boolean {
	return userRole === USER_ROLES.ADMIN || userRole === USER_ROLES.SUPER_ADMIN;
}
