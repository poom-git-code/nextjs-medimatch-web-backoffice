
import PublicLayout from "@components/layout/PublicLayout";
import Head from "next/head";
import { ReactElement } from "react";

const page = () => {
	return (
		<>
			<Head>
				<title>404</title>
			</Head>
			Not Found
		</>
	);
};

page.getLayout = function getLayout(page: ReactElement) {
	return <PublicLayout>{page}</PublicLayout>;
};

export default page