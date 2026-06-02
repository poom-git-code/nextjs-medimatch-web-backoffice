import ProtectLayout from "@components/layout/ProtectLayout";
import Head from "next/head";
import { ReactElement } from "react";
import { ActivityLogScreen } from "@features/activity-log";

const page = () => {
	return (
		<>
			<Head>
				<title>Activity Log</title>
			</Head>
			<ActivityLogScreen />
		</>
	);
};

page.getLayout = function getLayout(page: ReactElement) {
	return <ProtectLayout>{page}</ProtectLayout>;
};

export default page;
