import { useTranslation } from "react-i18next";
import { ActionTabBarCreditUsageHistory } from "./components/ActionTabBar";
import { InputSearchPackagePlan } from "./components/InputSearch";
import { FiltterPackage } from "./components/FiltterPackage";
import { TabelPackLog } from "../TabelPackLog";
import { useCreditManagementListStore } from "@features/credit-management/hooks/useCreditManagementListStore";
import React from "react";

export const CreditUsageHistory = () => {
	const { t } = useTranslation("credit_management");
	const { actionTabBar } = useCreditManagementListStore();

	const ActionTabBar: Record<string, React.ReactNode> = {
		active: <TabelPackLog />,
		expired: <TabelPackLog />,
	};
	return (
		<div className="p-4 sm:p-1 rounded-3xl mt-4">
			<div className="flex justify-between items-center mb-4 sm:mb-0.75">
				<h5 className="text-xl sm:text-2xl font-semibold text-info-blue-primary truncate">
					{t("credit_usage_history")}
				</h5>
			</div>

			<div className="mt-4 flex flex-col [@media(min-width:1440px)]:flex-row [@media(min-width:1440px)]:justify-between [@media(min-width:1440px)]:items-end gap-6">
				<div className="order-2 [@media(min-width:1440px)]:order-1">
					<ActionTabBarCreditUsageHistory />
				</div>

				<div className="order-1 [@media(min-width:1440px)]:order-2 flex flex-col [@media(min-width:1024px)]:flex-row items-stretch [@media(min-width:1024px)]:items-end gap-4 w-full [@media(min-width:1440px)]:w-auto">
					<div className="w-full [@media(min-width:1440px)]:w-auto">
						<InputSearchPackagePlan />
					</div>

					<div className="w-full [@media(min-width:1440px)]:w-auto flex justify-start">
						<FiltterPackage />
					</div>
				</div>
			</div>

			<div className="mt-6">{ActionTabBar[actionTabBar]}</div>
		</div>
	);
};
