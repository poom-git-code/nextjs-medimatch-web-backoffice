"use client";
import "@styles/globals.css";
import type { AppProps } from "next/app";
import React, { ReactElement, ReactNode, useEffect, useMemo, useState } from "react";
import { NextPage } from "next";
import { Toaster } from "@components/ui/Toast";
import { AnimatePresence } from "framer-motion";
import { useRouter } from "next/router";
import { myFont } from "@styles/fonts";
import { LoadingScreen } from "@components/ui/LoadingScreen";
import { QueryProvider } from "../providers/QueryProvider";
import I18nProvider from "@providers/I18nProvider";
import { ServicesProvider } from "@providers/ServicesProvider";
import useUserContext from "@hooks/useUserContext";
import { UserContextProvider } from "@providers/UserContextProvider";
import { applicationPublicPaths, ApplicationPublicPaths } from "@shared/types/applicationPath";
import { NuqsAdapter } from "nuqs/adapters/next/pages";
import * as gtag from "@libs/gtag";
import Script from "next/script";
import { KeycloakProvider, useKeycloak } from "@providers/KeycloakProvider";

export type NextPageWithLayout<P = object, IP = P> = NextPage<P, IP> & {
	getLayout?: (page: ReactElement) => ReactNode;
};
type AppPropsWithLayout = AppProps & {
	Component: NextPageWithLayout;
};

const RouteGuard: React.FC<React.PropsWithChildren<unknown>> = ({ children }) => {
	const router = useRouter();
	const { state } = useUserContext();
	const { authenticated, login } = useKeycloak();
	const [isHydrated, setIsHydrated] = useState(false);
	const isPublicPath = useMemo(
		() => applicationPublicPaths.includes(router.pathname as ApplicationPublicPaths),
		[router.pathname],
	);

	useEffect(() => {
		setIsHydrated(true);
	}, []);

	useEffect(() => {
		if (!isHydrated) return;

		if (!isPublicPath && !authenticated) {
			login();
		}
	}, [authenticated, isPublicPath, isHydrated, login]);

	if (!isHydrated || (!state.isReady && !isPublicPath)) {
		return <LoadingScreen className="h-screen w-full" />;
	}
	return <>{children}</>;
};

function App({ Component, pageProps }: AppPropsWithLayout) {
	const getLayout = Component.getLayout ?? ((page) => page);
	const router = useRouter();
	const lastUrl = React.useRef<string>("");

	useEffect(() => {
		if (!gtag.isGAEnabled) return;

		const handleRouteChange = (url: string) => {
			// Guard: กันยิงซ้ำหากเป็น Route เดิม (เช่นการเปลี่ยน query string บางประเภท)
			if (lastUrl.current === url) return;

			lastUrl.current = url;
			gtag.pageView(url);
		};

		router.events.on("routeChangeComplete", handleRouteChange);
		return () => {
			router.events.off("routeChangeComplete", handleRouteChange);
		};
	}, [router.events]);

	return (
		<>
			{/* โหลด Script GA4 เฉพาะเมื่อมี GA_ID และโหลดแบบ afterInteractive */}
			{gtag.isGAEnabled && (
				<>
					<Script
						strategy="afterInteractive"
						src={`https://www.googletagmanager.com/gtag/js?id=${gtag.GA_TRACKING_ID}`}
					/>
					<Script
						id="gtag-init"
						strategy="afterInteractive"
						dangerouslySetInnerHTML={{
							__html: `
							globalThis.dataLayer = globalThis.dataLayer || [];
							function gtag(){ globalThis.dataLayer.push(arguments); }
							gtag('js', new Date());
							gtag('config', '${gtag.GA_TRACKING_ID}', {
								page_path: globalThis.location.pathname,
							});
							`,
						}}
					/>
				</>
			)}

			<I18nProvider>
				<KeycloakProvider>
					<NuqsAdapter>
						<QueryProvider>
							<ServicesProvider>
								<UserContextProvider>
									<Toaster position="top-center" duration={2000} />
									<RouteGuard>
										<main className={myFont.className}>
											<AnimatePresence mode="wait">
												{getLayout(<Component {...pageProps} key={router.pathname} />)}
											</AnimatePresence>
										</main>
									</RouteGuard>
								</UserContextProvider>
							</ServicesProvider>
						</QueryProvider>
					</NuqsAdapter>
				</KeycloakProvider>
			</I18nProvider>
		</>
	);
}
export default App;
