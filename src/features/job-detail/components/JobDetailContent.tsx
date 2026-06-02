import { IconClockJobEditHistory } from "@assets/icons/Clock";
import { IconEdit } from "@assets/icons/Edit";
import { ActionButton } from "@components/shared/ActionButtons";
import { ReviewJobPostContent } from "@components/shared/ReviewJobPostContent";
import { LoadingSpin } from "@components/ui/LoadingSpin";
import { useJobDetailQuery } from "../hooks/useJobDetailQuery";
import { useJobDetailStore } from "../hooks/useJobDetailStore";
import { useApproveJobMutation, useRejectJobMutation } from "../hooks/useJobDetailMutation";
import { useJobEditHistoryQuery, JOB_EDIT_HISTORY_QUERY_KEY } from "../hooks/useJobEditHistoryQuery";
import JobEditHistoryModal from "./JobEditHistoryModal";
import { isEditableStatus } from "../types";
import { cn } from "@libs/utils/css";
import { publishGroup } from "@shared/types/packageType";
import { useUserContextStore } from "@stores/userContext";
import dayjs from "dayjs";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import useToast from "@hooks/useToast";
import ModelApproveJob from "@components/shared/model-dialog/ModelApproveJob";
import ModelRejectJob from "@components/shared/model-dialog/ModelRejectJob";
import { PackagesAvailable } from "@services/packageService";
import { resolveApplicationPath } from "@shared/types/applicationPath";

export const JobDetailContent = () => {
	const router = useRouter();
	const queryClient = useQueryClient();
	const { t } = useTranslation("job_detail");
	const userContextStore = useUserContextStore();
	const {
		mode,
		setForm,
		setJobDetail,
		form,
		setModelApproveOpen,
		setModelRejectOpen,
		modelRejectOpen,
		modelApproveOpen,
		modelEditHistoryOpen,
		setModelEditHistoryOpen,
		jobDetail,
	} = useJobDetailStore();
	const searchParm = useSearchParams();
	const jobId = searchParm.get("jobId");

	const { actions: toastActions } = useToast();

	const {
		data: editHistoryData,
		isLoading: isEditHistoryLoading,
	} = useJobEditHistoryQuery(
		userContextStore.facilityId ?? 0,
		Number(jobId ?? 0),
		modelEditHistoryOpen,
	);

	const { data, isLoading, error } = useJobDetailQuery(
		userContextStore.facilityId ?? 0,
		Number(jobId ?? 0),
	);

	// BR-02b / TR-004: silent redirect กลับ Job List เมื่อ BE ตอบ 403 (ไม่ใช่ creator/approver)
	React.useEffect(() => {
		const httpStatus = (error as { response?: { status?: number } } | null)?.response?.status;
		if (httpStatus === 403 || httpStatus === 404) {
			router.replace(resolveApplicationPath("/jobs/job-list"));
		}
	}, [error, router]);

	const currentUserId = userContextStore.userId ? Number(userContextStore.userId) : null;
	const isCreator = !!currentUserId && data?.createdBy?.id === currentUserId;
	const canEdit = isCreator && isEditableStatus(data?.status);
	const isRejected = (data?.status ?? "").toLowerCase() === "rejected";

	const { actions: approveActions, state: approveState } = useApproveJobMutation({
		onSuccess: () => {
			toastActions.success("Job approved successfully.");
			setModelApproveOpen(false);
			queryClient.removeQueries({ queryKey: ["pending-requests"], exact: false });
			router.push("/jobs/pending-requests");
		},
		onError: () => {
			toastActions.error("Failed to approve job. Please try again.");
		},
	});

	const { actions: rejectActions, state: rejectState } = useRejectJobMutation({
		onSuccess: () => {
			toastActions.success("Job rejected successfully.");
			setModelRejectOpen(false);
			queryClient.removeQueries({ queryKey: ["pending-requests"], exact: false });
			router.push("/jobs/pending-requests");
		},
		onError: () => {
			toastActions.error("Failed to reject job. Please try again.");
		},
	});

	React.useEffect(() => {
		if (data) {
			setJobDetail(data);
			setForm({
				department: `${data.department.id}`,
				departmentName: data.department.name,
				title: data.title,
				description: data.description,
				requiredPositions: `${data.requiredPositions}`,
				shiftType: data.shiftType.name,
				workDate: data.workDate,
				startTime: data.startTime,
				endTime: data.endTime,
				minWage: `${data.minWage}`,
				maxWage: `${data.maxWage}`,
				currency: data.currency,
				wageType: data.wageType,
				hideCompensation: data.hideCompensation,
				roleId: `${data.role.id}`,
				roleName: data.role.name,
				yearsExperience: data.workExperiences,
				specialties: (data.specialties || []).map((s) => ({ id: s.id, name: s.name })),
				subSpecialties: (data.specialties || []).flatMap((s) =>
					s.subSpecialties.map((sub) => ({ id: sub.id, name: sub.name, certificationId: s.id })),
				),
				candidateLevels: data.candidateLevels,
				publishGroup: data.publishGroup,
				publishGroupName: publishGroup[data.publishGroup],
				originalPublishGroup: data.originalPublishGroup,
				originalPublishGroupName: data.originalPublishGroup
					? (publishGroup[data.originalPublishGroup] ?? data.originalPublishGroup)
					: null,
				switchToNextAudience: data.switchToNextAudience,
				publishGroupIntervalMin: data.publishGroupIntervalMin,
				facilityPackageId: data.facilityPackageId,
				scheduleStartDate: data.scheduleStartAt,
				scheduleStartTime: dayjs(data.scheduleStartAt).format("HH:mm"),
				scheduleExpireDate: data.scheduleExpireAt,
				scheduleExpireTime: dayjs(data.scheduleExpireAt).format("HH:mm"),
				closingConditions: data.closeType,
				unitType: data.department?.unitType || "",
				unit: data.department?.unitType || "",
				unitName: data.department?.unitType || "",
				subUnit: data.workingUnit ? [data.workingUnit] : [],
				subUnitObjects: data.workingUnit ? [{ id: "0", name: data.workingUnit }] : [],
				minExperienceYear: Number(data.minExperienceYear),
				maxExperienceYear: Number(data.maxExperienceYear),
				isSchedule: data.isSchedule,
			});
		}
	}, [data]);

	React.useEffect(() => {
		return () => {
			queryClient.removeQueries({ queryKey: JOB_EDIT_HISTORY_QUERY_KEY, exact: false });
		};
	}, []);

	const rejectJob = () => {
		setModelApproveOpen(false);
		setModelRejectOpen(true);
	};

	const approveJob = () => {
		setModelApproveOpen(true);
		setModelRejectOpen(false);
	};

	const handleEdit = () => {
		router.push(`${resolveApplicationPath("/jobs/job-list/edit-job")}?jobId=${jobId}`);
	};

	if (isLoading) {
		return (
			<div className="flex justify-center items-start h-screen pt-20">
				<LoadingSpin className="h-10 w-10 sm:h-14 sm:w-14 md:h-16 md:w-16 lg:h-20 lg:w-20 text-text-primary" />
			</div>
		);
	}

	const cardActions = (
		<div className="flex flex-row items-center gap-2">
			<button
				className="flex items-center gap-2 cursor-pointer"
				onClick={() => setModelEditHistoryOpen(true)}
			>
				<IconClockJobEditHistory color="var(--color-primary-active-500)" />
				<h3 className="text-primary-active-500 text-base font-medium">{t("job_edit_history")}</h3>
			</button>
			{mode === "view" && canEdit && (
				<button
					onClick={handleEdit}
					className="flex items-center gap-1.5 bg-orange-500 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors ml-2 cursor-pointer"
				>
					<IconEdit className="size-4" />
					{t("edit")}
				</button>
			)}
		</div>
	);

	return (
		<div className="mt-6 pb-20">
			{isRejected && data?.rejectionReason && (
				<div
					role="alert"
					className="mb-4 flex items-start gap-3 rounded-lg border border-cherry-red-200 bg-cherry-red-50 px-4 py-3"
				>
					<span
						aria-hidden
						className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-cherry-red-600 text-xs font-bold text-white"
					>
						✕
					</span>
					<div className="flex-1">
						<p className="text-sm font-semibold text-cherry-red-800">
							{t("rejection_notice.title")}
						</p>
						<p className="mt-1 text-sm text-cherry-red-800">{data.rejectionReason}</p>
					</div>
				</div>
			)}

			<ReviewJobPostContent form={form} jobTypeName="Part-Time" actions={cardActions} />

			{mode === "view" && canEdit && (
				<p className="mt-4 text-sm">
					<span className="font-medium text-gray-700">{t("hint_text_label")}</span>{" "}
					<span className="text-text-slate-gray">{t("hint_text_value")}</span>
				</p>
			)}

			<JobEditHistoryModal
				open={modelEditHistoryOpen}
				onClose={() => setModelEditHistoryOpen(false)}
				isLoading={isEditHistoryLoading}
				items={editHistoryData}
			/>

			{mode === "pending" && (
				<>
					<div
						className={cn(
							"fixed bottom-0 left-auto right-0 z-50",
							"w-full md:w-[calc(100vw-var(--navbar-width,260px))]",
							"bg-white border-t border-gray-200 px-6 py-4 shadow-lg",
							"flex flex-col items-center md:flex-row md:justify-between md:items-center",
						)}
					>
						<span className="hidden md:block text-gray-blue-300-hover text-[12px] font-medium">
							You viewed this profile on {dayjs().format("DD/MM/YYYY")}
						</span>

						<div>
							<ActionButton
								variant={"reject"}
								label={t("button.reject_job")}
								className="px-4 mr-4 h-9 lg:h-auto md:px-1 lg:px-10"
								onClick={rejectJob}
							/>
							<ActionButton
								variant={"success"}
								label={t("button.approve_job")}
								className="px-4 h-9 lg:h-auto md:px-1 lg:px-10"
								onClick={approveJob}
							/>
						</div>

						<span className="md:hidden block mt-2 text-gray-blue-300-hover text-[12px] font-medium">
							You viewed this profile on {dayjs().format("DD/MM/YYYY")}
						</span>
					</div>

					<ModelApproveJob
						modelApproveOpen={modelApproveOpen}
						setModelApproveOpen={(v) => setModelApproveOpen(Boolean(v))}
						requiredPositions={jobDetail?.requiredPositions ?? 0}
						publishGroup={jobDetail?.publishGroup}
						isLoading={approveState.isLoading}
						error={approveState.error}
						onApproveJob={(packageSelect: PackagesAvailable | undefined) => {
							approveActions.execute({
								facilityId: userContextStore.facilityId ?? 0,
								jobId: Number(jobId ?? 0),
								facilityPackageId: packageSelect?.id,
							});
						}}
						onCloseModel={() => {
							setModelApproveOpen(false);
						}}
					/>
					<ModelRejectJob
						modelRejectJobOpen={modelRejectOpen}
						setModelRejectJobOpen={(v) => setModelRejectOpen(Boolean(v))}
						isLoading={rejectState.isLoading}
						error={rejectState.error}
						onRejectJob={(reason: string) => {
							rejectActions.execute({
								facilityId: userContextStore.facilityId ?? 0,
								jobId: Number(jobId ?? 0),
								reason,
							});
						}}
						onCloseModel={() => {
							setModelRejectOpen(false);
						}}
					/>
				</>
			)}
		</div>
	);
};
