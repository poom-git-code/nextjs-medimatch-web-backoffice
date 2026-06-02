import { useRequireRoles } from "@hooks/useRequireRoles";
import { Roles } from "@shared/types/roles";
import { RequestDetailStoreProvider } from "../hooks/useRequestDetailStore";
import { HeaderSection } from "../components/HeaderSection";
import { ContentTabBar } from "../components/ContentTabBar";

const Container: React.FC = () => {
	const { AuthorizedWrapper } = useRequireRoles([Roles.SUPERVISOR, Roles.PARTNER_ADMIN], false);

	return (
		<AuthorizedWrapper fallback={<div>Unauthorized</div>}>
			<div className="bg-white rounded-[15px] h-full overflow-y-auto px-5 py-3.75">
				<HeaderSection />
				<ContentTabBar />
			</div>
		</AuthorizedWrapper>
	);
};

export const RequestDetailScreen: React.FC = () => (
	<RequestDetailStoreProvider>
		<Container />
	</RequestDetailStoreProvider>
);

RequestDetailScreen.displayName = "JobDetailScreen";
