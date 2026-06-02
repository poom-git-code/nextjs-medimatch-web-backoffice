import ky, { KyInstance, Options } from "ky";
import { RestClient } from "./restClient";
import { HandledApiError } from "./medimatchError";
import { AuthenticationService } from "../authenticationService";
import { GenericRestClient } from "./restClient";
import { useAuthenticationStore } from "@stores/authentication";
import { useUserContextStore } from "@stores/userContext";
import keycloak from "@libs/keycloak";

export const HeaderKeys = {
	FACILITY_ID: "x-facility-id",
	LANGUAGE: "x-language",
	AUTHORIZATION: "authorization",
};

export type MediactResponse<T> = {
	status: string;
	message: string;
	data: T;
};

export class MediactRestClient implements RestClient {
	protected client: KyInstance;
	private refreshPromise: Promise<boolean> | null = null;
	private isRefreshing: boolean = false;

	constructor(protected readonly baseUrl: string) {
		this.client = ky.create({
			retry: 0,
			prefixUrl: baseUrl,
			hooks: {
				beforeRequest: [this.addHeaders.bind(this)],
				afterResponse: [this.handleTokenRefresh.bind(this), this.handleError.bind(this)],
			},
		});
	}

	private readonly addHeaders = (request: Request): void => {
		const savedLang = localStorage.getItem("i18nextLng");
		if (savedLang) {
			request.headers.set(HeaderKeys.LANGUAGE, savedLang.slice(0, 2).toLowerCase());
		}

		if (keycloak.token) {
			request.headers.set(HeaderKeys.AUTHORIZATION, `Bearer ${keycloak.token}`);
		}
	};

	private readonly handleTokenRefresh = async (
		request: Request,
		options: Options,
		response: Response,
	): Promise<Response> => {
		if (response.status !== 401 || this.isRefreshing) {
			return response;
		}

		this.refreshPromise ??= keycloak.updateToken(5);

		try {
			const refreshed = await this.refreshPromise;

			if (refreshed && keycloak.token) {
				const { setAccessToken } = useAuthenticationStore.getState();
				setAccessToken({ accessToken: keycloak.token });

				this.isRefreshing = true;

				try {
					const newRequest = request.clone();
					newRequest.headers.set(HeaderKeys.AUTHORIZATION, `Bearer ${keycloak.token}`);

					const retryResponse = await ky(newRequest, {
						...options,
						retry: 0,
					});

					return retryResponse;
				} finally {
					this.isRefreshing = false;
				}
			} else {
				console.warn("Token is still valid but API returned 401 - possible permission issue");
				return response;
			}
		} catch (error) {
			console.error("Token refresh failed, logging out...", error);
			this.handleAuthenticationFailure();
			return response;
		} finally {
			this.refreshPromise = null;
		}
	};

	private handleAuthenticationFailure(): void {
		const { clear: clearAuthentication } = useAuthenticationStore.getState();
		const { clear: clearUserContext } = useUserContextStore.getState();

		clearAuthentication();
		clearUserContext();

		keycloak.logout();
	}

	private handleError = async (
		request: Request,
		options: Options,
		response: Response,
	): Promise<Response> => {
		if (response.status !== 422) return response;

		if (response.headers.get("Content-Type")?.startsWith("application/json")) {
			const clonedResponse = response.clone();
			const { status, message } = await clonedResponse.json();

			if (status !== "0000") throw new HandledApiError(status, message);
		}

		return response;
	};

	async get<T>(url: string, options?: Options): Promise<T> {
		return this.client.get(url, options).json<T>();
	}

	async post<T>(url: string, options?: Options): Promise<T> {
		return this.client.post(url, options).json<T>();
	}

	async put<T>(url: string, options?: Options): Promise<T> {
		return this.client.put(url, options).json<T>();
	}

	async patch<T>(url: string, options?: Options): Promise<T> {
		return this.client.patch(url, options).json<T>();
	}

	async delete<T>(url: string, options?: Options): Promise<T> {
		return this.client.delete(url, options).json<T>();
	}

	async download(url: string, options?: Options): Promise<ArrayBuffer> {
		return this.client(url, options).arrayBuffer();
	}

	async downloadPost(url: string, options?: Options): Promise<ArrayBuffer> {
		return this.client.post(url, options).arrayBuffer();
	}
}
