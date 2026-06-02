"use client";

import { useRequireRoles } from "@hooks/useRequireRoles";
import { Roles } from "@shared/types/roles";
import { CreateJobStoreProvider } from "../hooks/useCreateJobStore";
import React from "react";
import { HeaderSection } from "../components/HeaderSection";
import { CreateJobPartTimeForm } from "../components/CreateJobPartTimeForm";

const Container: React.FC = () => {
	const { AuthorizedWrapper } = useRequireRoles([Roles.SUPERVISOR, Roles.PARTNER_ADMIN], false);

	return (
		<AuthorizedWrapper fallback={<div>Unauthorized</div>}>
			<div className="bg-white rounded-[15px] h-full overflow-y-auto px-5 py-3.75">
				{/* Content Section */}
				<HeaderSection />
				<CreateJobPartTimeForm />
			</div>
		</AuthorizedWrapper>
	);
};

const CreateJobScreens: React.FC = () => (
	<CreateJobStoreProvider>
		<Container />
	</CreateJobStoreProvider>
);

CreateJobScreens.displayName = "CreateJobScreen";

export { CreateJobScreens };
