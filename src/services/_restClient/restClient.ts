import ky, { KyInstance, Options } from "ky";

export interface RestClient {
	get<T>(url: string, options?: Options): Promise<T>;
	post<T>(url: string, options?: Options): Promise<T>;
	put<T>(url: string, options?: Options): Promise<T>;
	patch<T>(url: string, options?: Options): Promise<T>;
	delete<T>(url: string, options?: Options): Promise<T>;
	download(url: string, options?: Options): Promise<ArrayBuffer>;
	downloadPost(url: string, options?: Options): Promise<ArrayBuffer>;
}

export class GenericRestClient implements RestClient {
	protected client: KyInstance;

	constructor(protected readonly baseUrl: string) {
		this.client = ky.create({
			retry: 0,
			prefixUrl: baseUrl,
		});
	}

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
