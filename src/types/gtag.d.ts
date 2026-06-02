export {};

declare global {
	var gtag:
		| ((
				command: "config" | "event" | "js" | "set",
				targetId: string,
				config?: Record<string, any>,
		  ) => void)
		| undefined;

	var dataLayer: any[] | undefined;
}
