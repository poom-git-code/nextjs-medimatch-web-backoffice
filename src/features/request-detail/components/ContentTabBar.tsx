import { IconInformationCircleContained } from "@assets/icons/InformationCircleContained";
import { IconUserProfileAdd } from "@assets/icons/UserProfile";
import { ActionTabBar } from "@components/shared/ActionTabBar";
import React from "react";
import { JobDetailContent } from "./JobDetailContent";
import { useRequestDetailStore } from "../hooks/useRequestDetailStore";

export const ContentTabBar = () => {
	const [currentTab, setCurrentTab] = React.useState("job_details");
	const { jobDetail } = useRequestDetailStore();

	const myTabs = [
		{
			id: "job_details",
			label: "Job Details",
			icon: (
				<IconInformationCircleContained
					color={currentTab === "job_details" ? "#0B77C6" : "#96A4B1"}
				/>
			),
		},
		{
			id: "total_applicants",
			label: `Total Applicants (${jobDetail?.totalApplicants ?? 0})`,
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
		</>
	);
};
