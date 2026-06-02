"use client";

import ProtectLayout from "@components/layout/ProtectLayout";
import { CreditManagementScreen } from "@features/credit-management";
import Head from "next/head";
import { ReactElement } from "react";

const page = () => {
	return (
		<>
			<Head>
				<title>Credit Management</title>
			</Head>
			<CreditManagementScreen />
		</>
	);
};

page.getLayout = function getLayout(page: ReactElement) {
	return <ProtectLayout>{page}</ProtectLayout>;
};

export default page;
