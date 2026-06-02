import ProtectLayout from "@components/layout/ProtectLayout";
import { JobListScreen } from "@features/job-list";
import Head from "next/head";
import { ReactElement } from "react";

const page = () => {
	return (
		<>
			<Head>
				<title>Job List</title>
			</Head>
			<JobListScreen />
		</>
	);
};

page.getLayout = function getLayout(page: ReactElement) {
	return <ProtectLayout>{page}</ProtectLayout>;
};

export default page;
