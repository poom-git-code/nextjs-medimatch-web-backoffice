import localFont from "next/font/local";
export const myFont = localFont({
	src: [
		{
			path: "../assets/fonts/NotoSansThai-Thin.ttf",
			weight: "100",
			style: "normal",
		},
		{
			path: "../assets/fonts/NotoSansThai-ExtraLight.ttf",
			weight: "200",
			style: "normal",
		},
		{
			path: "../assets/fonts/NotoSansThai-Light.ttf",
			weight: "300",
			style: "normal",
		},
		{
			path: "../assets/fonts/NotoSansThai-Regular.ttf",
			weight: "400",
			style: "normal",
		},
		{
			path: "../assets/fonts/NotoSansThai-Medium.ttf",
			weight: "500",
			style: "normal",
		},
		{
			path: "../assets/fonts/NotoSansThai-SemiBold.ttf",
			weight: "600",
			style: "normal",
		},
		{
			path: "../assets/fonts/NotoSansThai-Bold.ttf",
			weight: "700",
			style: "normal",
		},
		{
			path: "../assets/fonts/NotoSansThai-ExtraBold.ttf",
			weight: "800",
			style: "normal",
		},
	],
	display: "swap",
	variable: "--font-myfont",
});
