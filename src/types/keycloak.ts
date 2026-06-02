import { UserRole } from "./role";


export type KeycloakUserInfo = {
	/** Keycloak user ID (subject) - UUID */
	sub: string;

	/** users.id in the system */
	preferred_id?: string;

	/** Username for login */
	preferred_username?: string;

	/** User role in the system */
	role: UserRole; // USER_ROLES.SUPER_ADMIN | USER_ROLES.ADMIN

	/** Facility ID that user has access to */
	authorize_facility?: string;

	/** Department ID that user has access to */
	authorize_department?: string;

	/** User email address */
	email: string;

	/** Full name */
	name: string;

	/** First name */
	given_name: string;

	/** Last name */
	family_name: string;
};
