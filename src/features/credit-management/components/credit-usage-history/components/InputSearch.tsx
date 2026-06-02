import { IconSearch } from "@assets/icons/Search";
import { ActionInput } from "@components/shared/ActionInput";
import { useCreditManagementListStore } from "@features/credit-management/hooks/useCreditManagementListStore";
import { useTranslation } from "react-i18next";

export const InputSearchPackagePlan = () => {
	const { t } = useTranslation("credit_management");
	const { searchPackage, setSearchPackage, setPage } = useCreditManagementListStore();

	const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const value = event.target.value;
		setPage(1);
		setSearchPackage(value);
	};

	return (
		<div>
			<ActionInput
				className="w-full md:min-w-100 md:max-w-xl h-10"
				label={t("input.search.label")}
				placeholder={t("input.search.placeholder")}
				suffixIcon={<IconSearch />}
				value={searchPackage}
				onChange={handleSearchChange}
			/>
		</div>
	);
};
