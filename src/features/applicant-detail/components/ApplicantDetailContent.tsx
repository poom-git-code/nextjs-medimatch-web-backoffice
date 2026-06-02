"use client";

import React from "react";
import { useTranslation } from "react-i18next";
import { ActionButton } from "@components/shared/ActionButtons";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@components/ui/Tooltip";
import { useApplicantDetailQuery } from "../hooks/useApplicantDetailQuery";
import { useHireApplicantMutation } from "../hooks/useHireApplicantMutation";
import useToast from "@hooks/useToast";
import { ApplicantDetailHeader } from "./ApplicantDetailHeader";
import { ApplicantDetailLeftPanel } from "./ApplicantDetailLeftPanel";
import { ApplicantDetailTabs } from "./ApplicantDetailTabs";
import { HireCandidateModal } from "./HireCandidateModal";

export const ApplicantDetailContent = () => {
	const { t } = useTranslation("applicant_detail");
	const { applicant, isLoading } = useApplicantDetailQuery();
	const [modalOpen, setModalOpen] = React.useState(false);
	const { actions: toastActions } = useToast();

	const { state: hireState, actions: hireActions } = useHireApplicantMutation({
		onSuccess: () => {
			setModalOpen(false);
			toastActions.success(t("toast.hire_success"));
		},
		onError: () => {
			toastActions.error(t("toast.hire_error"));
		},
	});

	const handleConfirmHire = () => {
		hireActions.execute();
	};

	if (isLoading || !applicant) {
		return (
			<div className="flex items-center justify-center min-h-screen">
				<span className="text-sm text-text-neutral-gray">{isLoading ? "Loading..." : ""}</span>
			</div>
		);
	}

	const isHired = applicant.status === "hired";

	return (
		<div className="flex flex-col h-full overflow-y-auto">
			{/* Main content */}
			<div className="flex-1 flex flex-col gap-4 pb-24">
				{/* Header hero */}
				<ApplicantDetailHeader applicant={applicant} />

				{/* Body: Left panel + Right tabs */}
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
					<div className="lg:col-span-5 xl:col-span-4 2xl:col-span-3">
						<ApplicantDetailLeftPanel applicant={applicant} />
					</div>

					<div className="lg:col-span-7 xl:col-span-8 2xl:col-span-9 bg-white rounded-[15px] border border-gray-100 shadow-sm p-5">
						<ApplicantDetailTabs applicant={applicant} />
					</div>
				</div>
			</div>

			{/* Sticky footer */}
			{!isHired && (
				<div className="fixed bottom-0 left-65 right-0 bg-white border-t border-gray-200 px-8 py-5 flex items-center justify-end rounded-bl-[20px] z-30 shadow-[0_-4px_20px_rgba(0,0,0,0.02)]">
					<TooltipProvider>
						<Tooltip>
							<TooltipTrigger asChild>
								<span>
									<ActionButton
										variant="success"
										size="m"
										className="px-6 py-2.5 text-sm font-medium shadow-sm"
										disabled={!applicant.canHire}
										onClick={() => setModalOpen(true)}
									>
										{t("footer.hire_button")}
									</ActionButton>
								</span>
							</TooltipTrigger>
							{!applicant.canHire && (
								<TooltipContent>
									<p>{t("footer.hire_disabled")}</p>
								</TooltipContent>
							)}
						</Tooltip>
					</TooltipProvider>
				</div>
			)}

			{/* Hire Confirmation Modal */}
			<HireCandidateModal
				open={modalOpen}
				onClose={() => setModalOpen(false)}
				onConfirm={handleConfirmHire}
				candidateName={applicant.name}
				isLoading={hireState.isLoading}
			/>
		</div>
	);
};
