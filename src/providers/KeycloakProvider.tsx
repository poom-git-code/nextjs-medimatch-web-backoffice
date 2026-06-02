"use client";
import {
	createContext,
	ReactNode,
	useContext,
	useEffect,
	useState,
	useCallback,
	useRef,
	useMemo,
} from "react";
import { KeycloakProfile } from "keycloak-js";
import keycloak, { initKeycloak } from "../libs/keycloak";
import { LoadingScreen } from "../components/ui/LoadingScreen";

interface KeycloakContextValue {
	initialized: boolean;
	authenticated: boolean;
	token: string | undefined;
	userProfile: KeycloakProfile | null;
	login: () => void;
	logout: () => void;
	updateToken: (minValidity?: number) => Promise<boolean>;
}

const KeycloakContext = createContext<KeycloakContextValue | undefined>(undefined);

export const KeycloakProvider = ({ children }: { children: ReactNode }) => {
	const [initialized, setInitialized] = useState(false);
	const [authenticated, setAuthenticated] = useState(false);
	const [token, setToken] = useState<string | undefined>(undefined);
	const [userProfile, setUserProfile] = useState<KeycloakProfile | null>(null);
	const [isError, setIsError] = useState(false);

	// ใช้ useRef เพื่อป้องกันการรันซ้ำใน React 18 Strict Mode
	const isInitialized = useRef(false);

	// --- Helper Functions ---

	const login = useCallback(() => {
		keycloak.login();
	}, []);

	const logout = useCallback(() => {
		// กำหนด redirectUri กลับมาที่หน้าแรกหลัง logout
		keycloak.logout({
			redirectUri: typeof window !== "undefined" ? window.location.origin : undefined,
		});
	}, []);

	const updateToken = useCallback(
		async (minValidity: number = 30): Promise<boolean> => {
			try {
				const refreshed = await keycloak.updateToken(minValidity);
				if (refreshed) {
					setToken(keycloak.token);
				}
				return refreshed;
			} catch (error) {
				console.error("Failed to update token:", error);
				login(); // ถ้า refresh ไม่ได้จริงๆ ให้บังคับ login ใหม่
				return false;
			}
		},
		[login],
	);

	// --- Initialization ---
	useEffect(() => {
		if (isInitialized.current) return;
		isInitialized.current = true;

		let refreshInterval: NodeJS.Timeout;

		const init = async () => {
			try {
				const isAuthenticated = await initKeycloak();

				setAuthenticated(isAuthenticated);
				setToken(keycloak.token);

				if (isAuthenticated) {
					try {
						const profile = await keycloak.loadUserProfile();
						setUserProfile(profile);

						console.log("User profile loaded:", profile);
					} catch (e) {
						console.error("User profile load failed", e);
					}

					// ตั้งค่า Proactive Token Refresh
					refreshInterval = setInterval(async () => {
						try {
							// ถ้า token จะหมดอายุใน 70 วินาที ให้ refresh ล่วงหน้า
							const refreshed = await keycloak.updateToken(70);
							if (refreshed) {
								setToken(keycloak.token);
							}
						} catch (err) {
							console.error("Proactive refresh failed", err);
						}
					}, 10000); // เช็คทุก 10 วินาที
				}
			} catch (error) {
				console.error("Keycloak initialization error:", error);
				setIsError(true);
			} finally {
				setInitialized(true);
			}
		};

		init();

		return () => {
			if (refreshInterval) clearInterval(refreshInterval);
		};
	}, []);

	// --- Event Listeners ---
	useEffect(() => {
		// จัดการเหตุการณ์ต่างๆ จากตัว Keycloak instance โดยตรง
		keycloak.onTokenExpired = () => {
			console.log("Token expired, attempting refresh...");
			updateToken(30);
		};

		keycloak.onAuthLogout = () => {
			setAuthenticated(false);
			setToken(undefined);
			setUserProfile(null);
		};
	}, [updateToken]);

	const contextValue = useMemo(
		() => ({
			initialized,
			authenticated,
			token,
			userProfile,
			login,
			logout,
			updateToken,
		}),
		[initialized, authenticated, token, userProfile, login, logout, updateToken],
	);

	if (isError) {
		return (
			<div className="flex h-screen w-full flex-col items-center justify-center bg-gray-50 p-4">
				<h1 className="text-2xl font-bold text-red-600">Connection Failed</h1>
				<p className="mt-2 text-gray-600 text-center">
					Unable to connect to the authentication server. <br />
					Please check your internet connection or contact admin.
				</p>
				<button
					onClick={() => window.location.reload()}
					className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
				>
					Try Again
				</button>
			</div>
		);
	}

	if (!initialized) {
		return <LoadingScreen loadingText="Verifying authentication..." />;
	}

	return <KeycloakContext.Provider value={contextValue}>{children}</KeycloakContext.Provider>;
};

export const useKeycloak = () => {
	const context = useContext(KeycloakContext);
	if (!context) {
		throw new Error("useKeycloak must be used within KeycloakProvider");
	}
	return context;
};
