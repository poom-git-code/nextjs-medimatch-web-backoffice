import ProtectLayout from "@components/layout/ProtectLayout";
import { EditJobScreen } from "@features/edit-job";
import Head from "next/head";
import { ReactElement } from "react";

const page = () => {
	return (
		<>
			<Head>
				<title>Edit Job</title>
			</Head>
			<EditJobScreen />
		</>
	);
};

page.getLayout = function getLayout(page: ReactElement) {
	return <ProtectLayout>{page}</ProtectLayout>;
};

export default page;
