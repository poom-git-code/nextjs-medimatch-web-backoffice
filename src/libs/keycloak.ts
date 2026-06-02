import Keycloak, { KeycloakConfig, KeycloakInitOptions } from "keycloak-js";
import { env } from "../config/env";

const keycloakConfig: KeycloakConfig = {
	url: env.keycloakUrl,
	realm: env.keycloakRealm,
	clientId: env.keycloakClientId,
};

const keycloak = typeof window !== "undefined" ? new Keycloak(keycloakConfig) : ({} as Keycloak);

export const keycloakInitOptions: KeycloakInitOptions = {
	onLoad: "check-sso",
	pkceMethod: "S256",

	checkLoginIframe: false,

	silentCheckSsoRedirectUri:
		typeof window !== "undefined" ? `${window.location.origin}/silent-check-sso.html` : undefined,

	responseMode: "query",
};

let _initFailed = false;

export const initKeycloak = async () => {
	if (typeof window === "undefined") return false;

	if (_initFailed) {
		throw new Error("Keycloak is unavailable. Init was previously aborted.");
	}

	if (keycloak.didInitialize) {
		return keycloak.authenticated || false;
	}

	try {
		const authenticated = await keycloak.init(keycloakInitOptions);
		console.log(`Keycloak initialized. Authenticated: ${authenticated}`);
		return authenticated;
	} catch (error) {
		_initFailed = true;
		console.error("Failed to initialize Keycloak:", error);
		throw error;
	}
};

export default keycloak;
