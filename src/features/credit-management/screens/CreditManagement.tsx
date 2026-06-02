"use client";

import { useRequireRoles } from "@hooks/useRequireRoles";
import { CreditManagementListStoreProvider } from "../hooks/useCreditManagementListStore";
import { Roles } from "@shared/types/roles";
import { CreditUsageHistory } from "../components/credit-usage-history/CreditUsageHistory";
import { ListMyPackageScreen } from "@features/list-my-package";


const Container: React.FC = () => {
	const { AuthorizedWrapper } = useRequireRoles([Roles.SUPERVISOR, Roles.PARTNER_ADMIN], false);

	return (
		<AuthorizedWrapper fallback={<div>Unauthorized</div>}>
			<div className="bg-white rounded-[15px] h-full overflow-y-auto px-5 py-3.75">
				<ListMyPackageScreen />
				<CreditUsageHistory />
			</div>
		</AuthorizedWrapper>
	);
};

const CreditManagementScreen: React.FC = () => (
	<CreditManagementListStoreProvider>
		<Container />
	</CreditManagementListStoreProvider>
);

CreditManagementScreen.displayName = "CreditManagementScreen";

export { CreditManagementScreen };
