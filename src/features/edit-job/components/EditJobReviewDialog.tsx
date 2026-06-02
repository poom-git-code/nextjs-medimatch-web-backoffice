import { Dialog, DialogContent, DialogFooter } from "@components/ui/Dialog";
import { ActionButton } from "@components/shared/ActionButtons";
import { useEditJobStore } from "../hooks/useEditJobStore";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import { useTranslation } from "react-i18next";
import React from "react";
import { useEditJobMutation } from "../hooks/useEditJobMutation";
import useToast from "@hooks/useToast";
import { EditJobPartTime } from "../types";
import { useUserContextStore } from "@stores/userContext";
import { useRouter } from "next/router";
import { ReviewJobPostContent } from "@components/shared/ReviewJobPostContent";
import { publishGroup } from "@shared/types/packageType";
import { formatTimeHHMM } from "@libs/utils/formatters";
import { resolveApplicationPath } from "@shared/types/applicationPath";

export const EditJobReviewDialog = () => {
	const router = useRouter();
	const { actions: toastActions } = useToast();
	const userContextStore = useUserContextStore();
	const { openReviewDialog, setOpenReviewDialog, form, jobDetail } = useEditJobStore();
	const { t } = useTranslation("edit_job");

	const { actions, state } = useEditJobMutation({
		onSuccess: () => {
			toastActions.success(t("toast.success"), t("toast.success_description"));
			setOpenReviewDialog(false);
			router.push(resolveApplicationPath("/jobs/job-list"));
		},
		onError: (error) => {
			toastActions.error(error?.message ? error?.message.split(":")[1] : t("toast.error"));
		},
	});

	const onOpenChangeClose = () => {
		if (state.isLoading) return;
		setOpenReviewDialog(false);
	};

	const handleSubmit = () => {
		if (!jobDetail) return;

		const payload: EditJobPartTime = {
			facilityId: Number(userContextStore.facilityId),
			departmentId: jobDetail.department.id,
			jobId: jobDetail.id,
			body: {
				requirements: {
					minWage: Number(form.minWage),
					maxWage: Number(form.maxWage),
					currency: form.currency,
					wageType: form.wageType,
					hideCompensation: form.hideCompensation,
				},
				candidateLevels: form.candidateLevels
					? form.candidateLevels.map(Number).filter(Boolean)
					: [],
			},
		};

		actions.execute(payload);
	};

	// Build the form object expected by ReviewJobPostContent
	const reviewForm = React.useMemo(() => {
		if (!jobDetail) return {};

		const specialtyNames = (jobDetail.specialties || []).map((s) => s.name);
		const subSpecialtyNames = (jobDetail.specialties || []).flatMap((s) =>
			s.subSpecialties.map((sub) => sub.name),
		);

		return {
			title: jobDetail.title,
			description: jobDetail.description,
			requiredPositions: jobDetail.requiredPositions?.toString() || "",
			workDate: jobDetail.workDate,
			startTime: jobDetail.startTime,
			endTime: jobDetail.endTime,
			departmentName: jobDetail.department?.name || "",
			roleName: jobDetail.role?.name || "",
			yearsExperience: jobDetail.workExperiences || "",
			specialtyName: specialtyNames,
			subSpecialtyName: subSpecialtyNames,
			unit: jobDetail.department?.unitType || "",
			subUnit: jobDetail.workingUnit ? [jobDetail.workingUnit] : [],
			publishGroup: jobDetail.publishGroup || "",
			publishGroupName: jobDetail.publishGroup
				? publishGroup[jobDetail.publishGroup] || jobDetail.publishGroup
				: "",
			switchToNextAudience: jobDetail.switchToNextAudience,
			waitTimeNextAudience: jobDetail.publishGroupIntervalMin?.toString() || "",
			postingSchedule: jobDetail.isSchedule ? "schedule_posting" : "instant_posting",
			scheduleStartDate: jobDetail.scheduleStartAt || "",
			scheduleStartTime: jobDetail.scheduleStartAt
				? formatTimeHHMM(new Date(jobDetail.scheduleStartAt))
				: "",
			closingConditions: jobDetail.closeType || "manual",
			// Editable fields from form
			minWage: form.minWage || "",
			maxWage: form.maxWage || "",
			currency: form.currency || "",
			wageType: form.wageType || "",
			hideCompensation: form.hideCompensation ?? false,
			candidateLevels: form.candidateLevels || [],
		};
	}, [jobDetail, form]);

	return (
		<Dialog open={openReviewDialog} onOpenChange={onOpenChangeClose}>
			<DialogContent
				className="max-w-[95vw] sm:max-w-3xl md:max-w-2xl lg:max-w-4xl h-[90vh] p-0 overflow-hidden rounded-3xl flex flex-col"
				showCloseButton={false}
			>
				{/* Header */}
				<div className="pt-6 pb-2 flex flex-col items-center shrink-0 bg-white">
					<h1 className="text-1xl sm:text-2xl font-bold text-[#1A202C]">{t("dialog.title")}</h1>
					<div className="w-24 h-1 bg-sky-blue rounded-full mt-3" />
				</div>

				{/* Content */}
				<div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
					<ReviewJobPostContent
						form={reviewForm}
						jobTypeName={t("job_type_name")}
					/>

					<p className="text-sm font-medium text-black/95 mt-6 text-center sm:text-start">
						{t("dialog.reviewJob.editabelCredentials")} :{" "}
						<span className="text-text-gray-blue">{t("dialog.reviewJob.wage_user_level")}</span>
					</p>
				</div>

				{/* Footer */}
				<DialogFooter className="flex flex-col md:flex-row gap-3 p-4 sm:p-6 pt-2 bg-white border-t border-gray-100 shrink-0 justify-between! items-center">
					<ActionButton className="pr-5!" variant={"primaryOutline"} onClick={onOpenChangeClose}>
						<KeyboardArrowLeftIcon />
						{t("dialog.footer.back_to_edit")}
					</ActionButton>

					<div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
						<ActionButton
							onClick={handleSubmit}
							variant="primaryNormal"
							isLoading={state.isLoading}
							className="w-full sm:w-auto h-11 px-8 rounded-sm bg-[#007EA8] hover:bg-[#006688] text-white flex items-center justify-center gap-2"
						>
							<span className="text-base font-medium">{t("dialog.footer.submit_changes")}</span>
						</ActionButton>
					</div>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

EditJobReviewDialog.displayName = "EditJobReviewDialog";
