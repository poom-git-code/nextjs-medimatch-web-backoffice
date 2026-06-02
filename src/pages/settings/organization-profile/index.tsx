import ProtectLayout from "@components/layout/ProtectLayout";
import Head from "next/head";
import { ReactElement } from "react";

const page = () => {
	return (
		<>
			<Head>
				<title>Organization Profile</title>
			</Head>
            <div>Organization Profile Page</div>
		</>
	);
};

page.getLayout = function getLayout(page: ReactElement) {
	return <ProtectLayout>{page}</ProtectLayout>;
};

export default page;
