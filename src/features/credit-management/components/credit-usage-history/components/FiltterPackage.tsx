import { IconFilter } from "@assets/icons/Filter";
import { ActionButton } from "@components/shared/ActionButtons";
import { useCreditManagementListStore } from "@features/credit-management/hooks/useCreditManagementListStore";
import { IconPDFExport } from "@assets/icons/PDFExport";
import { FilterListStoreProps, FilterPopover } from "@components/shared/FilterPopover";
import { useexportCsvFileMutation } from "@features/credit-management/hooks/useExportToCsvFileMutation";
import useToast from "@hooks/useToast";
import { useUserContextStore } from "@stores/userContext";
import { TAB_TO_STATUS } from "@features/credit-management/types";
import { useTranslation } from "react-i18next";

export const FiltterPackage = () => {
	const { t } = useTranslation("credit_management");
	const {
		page,
		pageLimit,
		setAnchorEl,
		searchPackage,
		JobTypeName,
		departmentsId,
		packageLopData,
		actionTabBar,
	} = useCreditManagementListStore();
	const { actions: toastActions } = useToast();
	const userContextStore = useUserContextStore();

	const { actions, state } = useexportCsvFileMutation({
		onSuccess: (csv: ArrayBuffer) => {
			const url = window.URL.createObjectURL(new Blob([csv]));
			const link = document.createElement("a");

			const fileName = `package-usage-logs-${new Date().toISOString().split("T")[0]}.csv`;

			link.href = url;
			link.setAttribute("download", fileName); // ตั้งชื่อไฟล์
			document.body.appendChild(link);
			link.click();

			// ทำความสะอาด
			link.parentNode?.removeChild(link);
			window.URL.revokeObjectURL(url);
			toastActions.success(t("message.download_success"));
		},
		onError: () => {
			toastActions.error(t("message.download_failed"));
		},
	});

	const handleClick = (event: React.MouseEvent<HTMLElement>) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClickExportPDF = () => {
		actions.execute({
			query: {
				departmentId: departmentsId ? Number(departmentsId) : undefined,
				type: JobTypeName,
				page: page,
				limit: pageLimit,
				facilityPackageStatus: TAB_TO_STATUS[actionTabBar],
			},
			facilityId: Number(userContextStore.facilityId ?? 0),
			searchPackage,
		});
	};

	return (
		<div className="flex flex-col [@media(min-width:375px)]:flex-row">
			<ActionButton
				variant="normal"
				onClick={handleClick}
				className="mr-4 [@media(min-width:1440px)]:mr-0 [@media(min-width:1440px)]:mx-4 px-5 py-2 h-10!"
				style={{
					boxShadow:
						"0px 3px 1px -2px #00000033, 0px 2px 2px 0px #00000024, 0px 1px 5px 0px #0000001F",
				}}
			>
				<IconFilter className="w-5 h-5 text-gray-700" />
				<span className="font-medium text-[14px]">{t("button.filter")}</span>
			</ActionButton>

			<FilterPopover
				useFilterListStore={
					useCreditManagementListStore as unknown as FilterListStoreProps["useFilterListStore"]
				}
			/>

			<ActionButton
				variant="normal"
				onClick={handleClickExportPDF}
				isLoading={state.isLoading}
				disabled={packageLopData.length === 0}
				className="px-3 py-2 mt-4 h-10! [@media(min-width:375px)]:mt-0"
				style={{
					boxShadow:
						"0px 3px 1px -2px #00000033, 0px 2px 2px 0px #00000024, 0px 1px 5px 0px #0000001F",
				}}
			>
				<IconPDFExport className="w-5 h-5 text-gray-700" />
				<span className="font-medium text-[14px]">{t("button.export_csv")}</span>
			</ActionButton>
		</div>
	);
};
