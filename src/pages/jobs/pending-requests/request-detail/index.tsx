import ProtectLayout from "@components/layout/ProtectLayout";
import { JobDetailScreen } from "@features/job-detail";
import Head from "next/head";
import { ReactElement } from "react";

const page = () => {
	return (
		<>
			<Head>
				<title>Job Detail</title>
			</Head>
			<JobDetailScreen mode="pending" />
		</>
	);
};

page.getLayout = function getLayout(page: ReactElement) {
	return <ProtectLayout>{page}</ProtectLayout>;
};

export default page;
