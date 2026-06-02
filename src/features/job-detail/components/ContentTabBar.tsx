import { IconInformationCircleContained } from "@assets/icons/InformationCircleContained";
import { IconUserProfileAdd } from "@assets/icons/UserProfile";
import { ActionTabBar } from "@components/shared/ActionTabBar";
import React from "react";
import { useTranslation } from "react-i18next";
import { JobDetailContent } from "./JobDetailContent";
import { useJobDetailStore } from "../hooks/useJobDetailStore";
import { JobApplicantsContent } from "@features/job-applicants";

export const ContentTabBar = () => {
	const [currentTab, setCurrentTab] = React.useState("job_details");
	const { t } = useTranslation("job_detail");
	const { jobDetail } = useJobDetailStore();

	const myTabs = [
		{
			id: "job_details",
			label: t("tabs.job_details"),
			icon: (
				<IconInformationCircleContained
					color={currentTab === "job_details" ? "#0B77C6" : "#96A4B1"}
				/>
			),
		},
		{
			id: "total_applicants",
			label: t("tabs.total_applicants", { count: jobDetail?.totalApplicants ?? 0 }),
			icon: (
				<IconUserProfileAdd color={currentTab === "total_applicants" ? "#0B77C6" : "#96A4B1"} />
			),
		},
	];

	return (
		<>
			<ActionTabBar
				tabBarClassName="max-w-[365px]"
				className="text-nowrap overflow-hidden text-ellipsis"
				tabs={myTabs}
				activeTab={currentTab}
				onTabChange={setCurrentTab}
			/>

			{currentTab === "job_details" && <JobDetailContent />}

			{currentTab === "total_applicants" && <JobApplicantsContent />}
		</>
	);
};
