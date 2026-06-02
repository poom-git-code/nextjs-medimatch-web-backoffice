import { Dialog, DialogContent, DialogFooter } from "@components/ui/Dialog";
import { ActionButton } from "@components/shared/ActionButtons";
import { useCreateJobStore } from "@features/create-job/hooks/useCreateJobStore";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import { useTranslation } from "react-i18next";
import React from "react";
import { FormStepper } from "./FormStepper";
import { CreditDeduction } from "./CreditDeduction";
import { useCreateJobPartTimeMutation } from "@features/create-job/hooks/useCreateJobMutation";
import useToast from "@hooks/useToast";
import {
	BodyCreateJobPartTime,
	CreateJobPartTime,
	publishGroupType,
	wageType,
} from "@features/create-job/types";
import { useUserContextStore } from "@stores/userContext";
import { useRouter } from "next/router";
import { Roles } from "@shared/types/roles";
import { useRequireRoles } from "@hooks/useRequireRoles";
import { CreateFormValues } from "@features/create-job/hooks/useCreateJobForm";
import { ReviewJobPostContent } from "@components/shared/ReviewJobPostContent";

export const CreateJobReviewDialog = () => {
	const router = useRouter();
	const [stepper, setStepper] = React.useState(1);
	const { actions: toastActions } = useToast();
	const userContextStore = useUserContextStore();
	const { openReviewDialog, setOpenReviewDialog, packagePartTime, form, setForm } = useCreateJobStore();
	const { t } = useTranslation("create_job");
	const { isAllowed: partnerAdmin } = useRequireRoles([Roles.PARTNER_ADMIN], false);
	const { isAllowed: supervisor } = useRequireRoles([Roles.SUPERVISOR], false);
	const { actions, state } = useCreateJobPartTimeMutation({
		onSuccess: () => {
			if (partnerAdmin) {
				toastActions.success(t("toast.success"));
			} else if (supervisor) {
				toastActions.success(t("toast.successSupervisor"));
			}

			setOpenReviewDialog(false);
			setForm({} as CreateFormValues);
			router.push("/jobs/job-list");
		},
		onError: (error) => {
			const detail = error?.message?.split(":")?.[1]?.trim();
			toastActions.error(detail || t("toast.error"));
		},
	});

	const numericLevels = form.candidateLevels ? form.candidateLevels.map(Number) : [];

	const createJob: BodyCreateJobPartTime = {
		title: form.title,
		description: form.description,
		requiredPositions: Number(form.requiredPositions),
		shiftTypeId: Number(form.shiftType),
		workDate: form.workDate ? new Date(form.workDate).toISOString() : "",
		startTime: form.startTime,
		endTime: form.endTime,
		minWage: Number(form.minWage),
		maxWage: Number(form.maxWage),
		currency: form.currency,
		wageType: form.wageType as wageType,
		hideCompensation: form.hideCompensation,
		roleId: Number(form.roleId),
		minExperienceYear: form.minExperienceYear,
		maxExperienceYear: form.maxExperienceYear,
		specialtyIds: (form.specialties ?? []).map((s: { id: number }) => s.id),
		subSpecialties: (form.subSpecialties ?? []).map((s: { id: number; certificationId: number }) => ({ id: s.id, specialtyId: s.certificationId })),
		units: form.unit
			? (form.subUnit ?? []).length > 0
				? (form.subUnit as string[]).map((subId) => ({
						categoryMasterId: Number(form.unit),
						subCategoryMasterId: Number(subId),
					}))
				: [{ categoryMasterId: Number(form.unit) }]
			: [],
		unitType: form.unitType || undefined,
		candidateLevels: numericLevels,
		publishGroup: form.publishGroup as publishGroupType,
		switchToNextAudience: form.switchToNextAudience,
		publishGroupIntervalMin: Number(form.waitTimeNextAudience),
		facilityPackageId: form.facilityPackageId ? Number(form.facilityPackageId) : null,
		isSchedule: form.postingSchedule === "schedule_posting",
		scheduleStartDate: form.scheduleStartDate ? new Date(form.scheduleStartDate).toISOString() : "",
		scheduleStartTime: form.scheduleStartTime ?? "",
	};

	const onOpenChangeClose = () => {
		if (state.isLoading) return;

		setOpenReviewDialog(false);
		setStepper(1);
	};


	const executeApi = () => {
		const jsonData: CreateJobPartTime = {
			facilityId: Number(userContextStore.facilityId),
			departmentId: Number(form.department),
			body: createJob,
		};

		actions.execute(jsonData);
	};

	const handleSubmit = () => {
		if (partnerAdmin) {
			if (packagePartTime && stepper === 1) {
				setStepper(stepper + 1);
			} else {
				executeApi();
			}
		}

		if (supervisor) {
			executeApi();
		}
	};

	const onOpenChangeBack = () => {
		if (stepper > 1) {
			setStepper(stepper - 1);
		} else {
			onOpenChangeClose();
		}
	};

	return (
		<Dialog open={openReviewDialog} onOpenChange={onOpenChangeClose}>
			<DialogContent
				// ปรับความกว้างสูงสุดและจัดหน้าจอให้รองรับทุกขนาด
				className="max-w-[95vw] sm:max-w-3xl md:max-w-2xl lg:max-w-4xl h-[90vh] p-0 overflow-hidden rounded-3xl flex flex-col"
				showCloseButton={false}
			>
				{/* ส่วนหัว: หัวข้อหลักและเส้นใต้ */}
				<div className="pt-6 pb-2 flex flex-col items-center shrink-0 bg-white">
					<h1 className="text-1xl sm:text-2xl font-bold text-[#1A202C]">{t("dialog.title")}</h1>
					<div className="w-24 h-1 bg-sky-blue rounded-full mt-3" />
				</div>

				{/* ส่วนเนื้อหาหลัก: สกอลล์ได้ภายใน */}
				<div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
					{packagePartTime && <FormStepper currentStep={stepper} />}
					{stepper === 1 && (
						<>
							<ReviewJobPostContent
								form={form}
								jobTypeName={
									packagePartTime?.package?.type === "PARTTIME"
										? "Part-Time"
										: packagePartTime?.package?.type === "FULLTIME"
											? "Full-Time"
											: undefined
								}
							/>

							{/* หมายเหตุท้ายเนื้อหา */}
							<p className="text-sm font-medium text-black/95 mt-6 text-center sm:text-start">
								{t("dialog.reviewJob.editabelCredentials")} :{" "}
								<span className="text-text-gray-blue">{t("dialog.reviewJob.wage_user_level")}</span>
							</p>
						</>
					)}

					{stepper === 2 && <CreditDeduction />}
				</div>

				{/* ส่วนท้าย: ปุ่มดำเนินการต่างๆ */}
				<DialogFooter className="flex flex-col md:flex-row gap-3 p-4 sm:p-6 pt-2 bg-white border-t border-gray-100 shrink-0 justify-between! items-center">
					{/* ปุ่ม Back ในจอซ้าย */}
					<ActionButton className="pr-5!" variant={"primaryOutline"} onClick={onOpenChangeBack}>
						<KeyboardArrowLeftIcon />
						{stepper === 1 ? t("dialog.footer.back_to_edit") : t("dialog.footer.back")}
					</ActionButton>

					{/* กลุ่มปุ่มด้านขวา */}
					<div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
						{/* ปุ่ม Submit */}
						<ActionButton
							onClick={handleSubmit}
							variant="primaryNormal"
							isLoading={state.isLoading}
							className="w-full sm:w-auto h-11 px-8 rounded-sm bg-[#007EA8] hover:bg-[#006688] text-white flex items-center justify-center gap-2"
						>
							<span className="text-base font-medium">
								{supervisor
									? t("dialog.footer.submit_request")
									: partnerAdmin && stepper === 1 && packagePartTime
										? t("dialog.footer.next")
										: t("dialog.footer.post_job")}
							</span>
						</ActionButton>
					</div>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

CreateJobReviewDialog.displayName = "CreateJobReviewDialog";
