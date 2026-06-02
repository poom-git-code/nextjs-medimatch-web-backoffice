import { useRequireRoles } from "@hooks/useRequireRoles";
import { Roles } from "@shared/types/roles";
import { JobListStoreProvider } from "../hooks/useJobListStore";
import React from "react";
import { HeaderSection } from "../components/HearderPage";
import { FilterSection } from "../components/FilterSection";
import { ContentTable } from "../components/ContentTable";
import ModelViewAllFacilityPackage from "../components/model-dialog/ModelViewAllFacilityPackage";

const Container: React.FC = () => {
	const { AuthorizedWrapper } = useRequireRoles([Roles.SUPERVISOR, Roles.PARTNER_ADMIN], false);

	return (
		<AuthorizedWrapper fallback={<div>Unauthorized</div>}>
			<div className="bg-white rounded-[15px] h-full overflow-hidden px-5 py-3.75 grid grid-rows-[auto_auto_1fr]">
				<HeaderSection />
				<FilterSection />
				<ContentTable />
				<ModelViewAllFacilityPackage />
			</div>
		</AuthorizedWrapper>
	);
};

const JobListScreen: React.FC = () => (
	<JobListStoreProvider>
		<Container />
	</JobListStoreProvider>
);

JobListScreen.displayName = "JobListScreen";

export { JobListScreen };
