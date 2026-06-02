import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
	return (
		<Html lang="en">
			<Head>
				<link rel="icon" href="/favicon.ico" />
				<meta name="description" content="Medimatch Web Backoffice" />
			</Head>
			<body className="antialiased h-screen overflow-hidden">
				<Main />
				<NextScript />
			</body>
		</Html>
	);
}
