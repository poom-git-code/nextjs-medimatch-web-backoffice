export const env = {
	apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8089",
	applicationName: process.env.NEXT_PUBLIC_APPLICATION_NAME ?? "MediMatch!",
	applicationEnvironment: process.env.NEXT_PUBLIC_APPLICATION_ENVIRONMENT ?? "dev",
	applicationVersion: process.env.NEXT_PUBLIC_APPLICATION_VERSION ?? "1.0.0",
	gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
	xApiKey: process.env.NEXT_PUBLIC_X_API_KEY ?? "", //
	apiBaseUrlJobService: process.env.NEXT_PUBLIC_API_BASE_URL_JOB_SERVICE || "http://localhost:8084",

	// Keycloak SSO
	keycloakUrl: process.env.NEXT_PUBLIC_KEYCLOAK_URL ?? "http://localhost:8080",
	keycloakRealm: process.env.NEXT_PUBLIC_KEYCLOAK_REALM ?? "mediact",
	keycloakClientId: process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID ?? "medimatch-web",

	// Cross-app URLs
	portalWebUrl: process.env.NEXT_PUBLIC_PORTAL_WEB_URL ?? "http://localhost:3000",
	mediworkWebUrl: process.env.NEXT_PUBLIC_MEDIWORK_WEB_URL ?? "http://localhost:3001",
};
