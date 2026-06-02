import { useRequireRoles } from "@hooks/useRequireRoles";
import { Roles } from "@shared/types/roles";
import { JobDetailStoreProvider, useJobDetailStore } from "../hooks/useJobDetailStore";
import { HeaderSection } from "../components/HeaderSection";
import { ContentTabBar } from "../components/ContentTabBar";
import { JobDetailMode } from "../types";
import { resolveApplicationPath } from "@shared/types/applicationPath";
import { LoadingSpin } from "@components/ui/LoadingSpin";
import { useUserContextStore } from "@stores/userContext";
import { useRouter } from "next/navigation";
import React from "react";

// BR-02b: silent redirect — รอจน userContext พร้อมและรู้ role จริงก่อน redirect (ป้องกัน flash redirect ระหว่าง login)
const UnauthorizedRedirect: React.FC = () => {
	const router = useRouter();
	const isReady = useUserContextStore((s) => s.isReady);
	const roleName = useUserContextStore((s) => s.role?.name);
	React.useEffect(() => {
		if (!isReady) return;
		const allowed: string[] = [Roles.SUPERVISOR, Roles.PARTNER_ADMIN];
		if (roleName && !allowed.includes(roleName)) {
			router.replace(resolveApplicationPath("/jobs/job-list"));
		}
	}, [isReady, roleName, router]);
	return (
		<div className="flex justify-center items-start h-screen pt-20">
			<LoadingSpin className="h-10 w-10 text-text-primary" />
		</div>
	);
};

const Container: React.FC = () => {
	const { AuthorizedWrapper } = useRequireRoles([Roles.SUPERVISOR, Roles.PARTNER_ADMIN], false);

	return (
		<AuthorizedWrapper fallback={<UnauthorizedRedirect />}>
			<div className="bg-white rounded-[15px] h-full overflow-y-auto px-5 py-3.75">
				<HeaderSection />
				<ContentTabBar />
			</div>
		</AuthorizedWrapper>
	);
};

const ModeInitializer: React.FC<{ mode: JobDetailMode }> = ({ mode }) => {
	const { setMode } = useJobDetailStore();

	React.useEffect(() => {
		setMode(mode);
	}, [mode, setMode]);

	return null;
};

export interface JobDetailScreenProps {
	mode?: JobDetailMode;
}

export const JobDetailScreen: React.FC<JobDetailScreenProps> = ({ mode = "view" }) => (
	<JobDetailStoreProvider>
		<ModeInitializer mode={mode} />
		<Container />
	</JobDetailStoreProvider>
);
