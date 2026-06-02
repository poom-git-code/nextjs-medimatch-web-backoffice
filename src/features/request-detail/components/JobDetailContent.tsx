import { IconClockJobEditHistory } from "@assets/icons/Clock";
import { ActionButton } from "@components/shared/ActionButtons";
import { ReviewJobPostContent } from "@components/shared/ReviewJobPostContent";
import { LoadingSpin } from "@components/ui/LoadingSpin";
import { useRequestDetailQuery } from "../hooks/useRequestDetailQuery";
import { useRequestDetailStore } from "../hooks/useRequestDetailStore";
import { useApproveJobMutation, useRejectJobMutation } from "../hooks/useRequestDetailMutation";
import { cn } from "@libs/utils/css";
import { resolveTimeHHmmss } from "@libs/utils/date";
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

export const JobDetailContent = () => {
	const router = useRouter();
	const queryClient = useQueryClient();
	const { t } = useTranslation("request_detail");
	const userContextStore = useUserContextStore();
	const {
		setForm,
		setJobDetail,
		form,
		setModelApproveOpen,
		setModelRejectOpen,
		modelRejectOpen,
		modelApproveOpen,
		jobDetail,
	} = useRequestDetailStore();
	const searchParm = useSearchParams();
	const jobId = searchParm.get("jobId");

	const { actions: toastActions } = useToast();

	const { data, isLoading } = useRequestDetailQuery(
		userContextStore.facilityId ?? 0,
		Number(jobId ?? 0),
	);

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
				startTime: resolveTimeHHmmss(new Date(data.startTime)),
				endTime: resolveTimeHHmmss(new Date(data.endTime)),
				minWage: `${data.minWage}`,
				maxWage: `${data.maxWage}`,
				currency: data.currency,
				wageType: data.wageType,
				hideCompensation: data.hideCompensation,
				roleId: `${data.role.id}`,
				roleName: data.role.name,
				yearsExperience: data.workExperiences,
				specialtyId: [],
				specialtyName: [],
				subSpecialtyId: [],
				subSpecialtyName: [],
				candidateLevels: data.candidateLevels,
				publishGroup: data.publishGroup,
				publishGroupName: publishGroup[data.publishGroup],
				switchToNextAudience: data.switchToNextAudience,
				publishGroupIntervalMin: data.publishGroupIntervalMin,
				facilityPackageId: data.facilityPackageId,
				scheduleStartDate: data.scheduleStartAt,
				scheduleStartTime: dayjs(data.scheduleStartAt).format("HH:mm"),
				scheduleExpireDate: data.scheduleExpireAt,
				scheduleExpireTime: dayjs(data.scheduleExpireAt).format("HH:mm"),
				closingConditions: data.closeType,
				unitType: "",
				unit: "",
				subUnit: [],
			});
		}
	}, [data]);

	const rejectJob = () => {
		setModelApproveOpen(false);
		setModelRejectOpen(true);
	};

	const approveJob = () => {
		setModelApproveOpen(true);
		setModelRejectOpen(false);
	};

	if (isLoading) {
		return (
			<div className="flex justify-center items-start h-screen pt-20">
				<LoadingSpin className="h-10 w-10 sm:h-14 sm:w-14 md:h-16 md:w-16 lg:h-20 lg:w-20 text-text-primary" />
			</div>
		);
	}

	return (
		<div className="mt-6 pb-20 relative">
			<div className="absolute right-0 hidden [@media(min-width:375px)]:block mt-25 [@media(min-width:426px)]:mt-16 [@media(min-width:940px)]:mt-6.25 mr-3 [@media(min-width:1044px)]:mr-8">
				<div className="flex flex-row items-center gap-2">
					<IconClockJobEditHistory color="#0B77C6" />
					<h3 className="text-primary-active-500 text-[16px] font-medium">
						{t("job_edit_history")}
					</h3>
				</div>
			</div>
			<ReviewJobPostContent form={form} />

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
		</div>
	);
};
