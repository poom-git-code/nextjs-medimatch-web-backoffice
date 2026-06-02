import ProtectLayout from "@components/layout/ProtectLayout";
import { ApplicantDetailScreen } from "@features/applicant-detail";
import Head from "next/head";
import { ReactElement } from "react";

const page = () => {
	return (
		<>
			<Head>
				<title>Applicant Detail</title>
			</Head>
			<ApplicantDetailScreen />
		</>
	);
};

page.getLayout = function getLayout(page: ReactElement) {
	return <ProtectLayout>{page}</ProtectLayout>;
};

export default page;
