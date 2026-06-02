import { ActionButton } from "@components/shared/ActionButtons";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";
import { useJobListStore } from "../hooks/useJobListStore";
import { useCreateJobMutation } from "../hooks/useCreateJobMutation";
import useToast from "@hooks/useToast";
import { useUserContextStore } from "@stores/userContext";
import { useRequireRoles } from "@hooks/useRequireRoles";
import { FacilitPackagesAvailable } from "../types/FacilitPackagesAvailable";
import { Roles } from "@shared/types/roles";

const HeaderSection = () => {
	const { t } = useTranslation("job_list");
	const { actions: toastActions } = useToast();
	const router = useRouter();
	const userContextStore = useUserContextStore();
	const { setOpenModel } = useJobListStore();
	const { isAllowed: isPartnerAdmin } = useRequireRoles([Roles.PARTNER_ADMIN], false);
	const { isAllowed: isSupervisor } = useRequireRoles([Roles.SUPERVISOR], false);
	const { actions, state } = useCreateJobMutation({
		onSuccess: (data) => {
			if (data.data.length === 1) {
				nextPage(data.data[0].id);
			} else if (data.data.length > 1) {
				setOpenModel(true);
			} else {
				nextPage();
			}
		},
		onError: () => toastActions.error(t("toast.error")),
	});

	const nextPage = (facilityPackageId?: number) => {
		router.push(
			`/jobs/job-list/create-job${facilityPackageId ? `?facilityPackageId=${facilityPackageId}` : ""}`,
		);
	};

	const onClickCreateJob = () => {
		if (isPartnerAdmin) {
			const item: FacilitPackagesAvailable = {
				facilityId: Number(userContextStore.facilityId),
				package_type: "PARTTIME",
			};
			actions.execute(item);
		} else {
			nextPage();
		}
	};

	return (
		<div className="flex justify-between items-center mb-4">
			<div className="flex flex-col">
				<h5 className="text-xl sm:text-2xl font-semibold text-info-blue-primary truncate">
					{t("job_list")}
				</h5>
				{isSupervisor && (
					<p className="text-sm text-text-gray-body">{t("subtitle_supervisor")}</p>
				)}
			</div>
			<ActionButton
				variant="primaryNormal"
				className="font-medium shadow-none text-[16px] sm:text-[18px] px-6"
				onClick={onClickCreateJob}
				isLoading={state.isLoading}
				disabled={state.isLoading}
			>
				{t("create_job")}
			</ActionButton>
		</div>
	);
};

HeaderSection.displayName = "HeaderSection";

export { HeaderSection };

// Keep backward-compatible alias
export const HearderPage = HeaderSection;
