import { ActionTabBar } from "@components/shared/ActionTabBar";
import { useCreditManagementListStore } from "@features/credit-management/hooks/useCreditManagementListStore";
import { useTranslation } from "react-i18next";

export const ActionTabBarCreditUsageHistory = () => {
	const { t } = useTranslation("credit_management");
	const { setActionTabBar, actionTabBar: currentTab } = useCreditManagementListStore();

	const myTabs = [
		{
			id: "active",
			label: t("tab.active"),
		},
		{
			id: "expired",
			label: t("tab.expired"),
		},
	];

	return (
		<div className="w-full [@media(min-width:768px)]:w-45">
			<ActionTabBar
				className="flex w-full *:flex-1 [@media(min-width:768px)]:w-auto [@media(min-width:768px)]:flex-none border-text-black-alpha-60! border-b-[2.5px]"
				tabs={myTabs}
				activeTab={currentTab}
				onTabChange={setActionTabBar}
				activeColor="text-primary-active-500! border-primary-active-500! -mb-[2px]!"
				notActiveColor="text-text-black-alpha-60! -mb-[2px]!"
			/>
		</div>
	);
};
