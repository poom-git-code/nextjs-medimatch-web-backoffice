"use client";

import { PendingRequequestsStoreProvider } from "../hooks/usePendingRequequestsStore";
import { useRequireRoles } from "@hooks/useRequireRoles";
import { Roles } from "@shared/types/roles";
import { HearderPendinRequests } from "../components/Hearder";
import { TabelPendingRequequests } from "../components/TabelPendingRequests";

const Container: React.FC = () => {
	const { AuthorizedWrapper } = useRequireRoles([Roles.SUPERVISOR, Roles.PARTNER_ADMIN], false);

	return (
		<AuthorizedWrapper fallback={<div>Unauthorized</div>}>
			<div className="bg-white rounded-[15px] h-full overflow-hidden px-5 pb-3.75 grid grid-rows-[auto_1fr] gap-2">
				{/* Content Section */}
				<HearderPendinRequests />
				<TabelPendingRequequests />
			</div>
		</AuthorizedWrapper>
	);
};

const PendingRequestsScreen: React.FC = () => (
	<PendingRequequestsStoreProvider>
		<Container />
	</PendingRequequestsStoreProvider>
);

PendingRequestsScreen.displayName = "PendingRequestsScreen";

export { PendingRequestsScreen };
