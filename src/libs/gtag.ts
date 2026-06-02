import { env } from "@config/env";

export const GA_TRACKING_ID = env.gaId;
export const isGAEnabled = !!GA_TRACKING_ID;

export const pageView = (url: string) => {
	// ตรวจสอบผ่าน globalThis เพื่อความปลอดภัยในทุก environment
	if (!isGAEnabled || globalThis.gtag === undefined) return;

	globalThis.gtag("config", GA_TRACKING_ID as string, {
		page_path: url,
	});
};

export const event = (name: string, { ...params }: Record<string, any> = {}) => {
	if (!isGAEnabled || globalThis.gtag === undefined) return;

	globalThis.gtag("event", name, { ...params });
};
