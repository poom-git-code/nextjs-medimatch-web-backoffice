import ProtectLayout from "@components/layout/ProtectLayout";
import { CreateJobScreens } from "@features/create-job";
import Head from "next/head";
import { ReactElement } from "react";

const page = () => {
    return (
        <>
            <Head>
                <title>Create Job</title>
            </Head>
            <CreateJobScreens />
        </>
    );
};

page.getLayout = function getLayout(page: ReactElement) {
    return <ProtectLayout>{page}</ProtectLayout>;
};

export default page;
