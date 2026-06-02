import ProtectLayout from "@components/layout/ProtectLayout";
import { PendingRequestsScreen } from "@features/pending-requests";
import Head from "next/head";
import { ReactElement } from "react";

const page = () => {
	return (
		<>
			<Head>
				<title>Pending Requests</title>
			</Head>
			<PendingRequestsScreen />
		</>
	);
};

page.getLayout = function getLayout(page: ReactElement) {
	return <ProtectLayout>{page}</ProtectLayout>;
};

export default page;
