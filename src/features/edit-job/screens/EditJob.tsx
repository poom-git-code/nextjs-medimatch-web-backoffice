import { useRequireRoles } from "@hooks/useRequireRoles";
import { Roles } from "@shared/types/roles";
import { EditJobStoreProvider, useEditJobStore } from "../hooks/useEditJobStore";
import React from "react";
import { HeaderSection } from "../components/HeaderSection";
import { EditJobPartTimeForm } from "../components/EditJobPartTimeForm";
import { useEditJobQuery } from "../hooks/useEditJobQuery";
import { useUserContextStore } from "@stores/userContext";
import { useRouter } from "next/router";
import { LoadingSpin } from "@components/ui/LoadingSpin";
import { useTranslation } from "react-i18next";

const Container: React.FC = () => {
	const { AuthorizedWrapper } = useRequireRoles([Roles.SUPERVISOR, Roles.PARTNER_ADMIN], false);
	const { t } = useTranslation("edit_job");
	const userContextStore = useUserContextStore();
	const router = useRouter();
	const jobId = Number(router.query.jobId);
	const facilityId = Number(userContextStore.facilityId);
	const { setJobDetail, jobDetail: storeJobDetail } = useEditJobStore();

	const { data: jobDetail, isLoading } = useEditJobQuery(facilityId, jobId);

	React.useEffect(() => {
		if (jobDetail) {
			setJobDetail(jobDetail);
		}
	}, [jobDetail]);

	if (isLoading || !storeJobDetail) {
		return (
			<div className="flex justify-center items-start h-screen pt-20">
				<LoadingSpin className="h-10 w-10 sm:h-14 sm:w-14 md:h-16 md:w-16 lg:h-20 lg:w-20 text-text-primary" />
			</div>
		);
	}

	if (!jobDetail) {
		return null;
	}

	return (
		<AuthorizedWrapper fallback={<div>{t("unauthorized")}</div>}>
			<div className="bg-white rounded-[15px] h-full overflow-y-auto px-5 py-3.75">
				<HeaderSection />
				<EditJobPartTimeForm />
			</div>
		</AuthorizedWrapper>
	);
};

const EditJobScreen: React.FC = () => (
	<EditJobStoreProvider>
		<Container />
	</EditJobStoreProvider>
);

EditJobScreen.displayName = "EditJobScreen";

export { EditJobScreen };
