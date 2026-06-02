"use client";

import { useTranslation } from "react-i18next";
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@components/ui/Dialog";
import { ActionButton } from "@components/shared/ActionButtons";

interface HireCandidateModalProps {
	open: boolean;
	onClose: () => void;
	onConfirm: () => void;
	candidateName: string;
	isLoading?: boolean;
}

export const HireCandidateModal = ({
	open,
	onClose,
	onConfirm,
	candidateName,
	isLoading,
}: HireCandidateModalProps) => {
	const { t } = useTranslation("applicant_detail");
	return (
		<Dialog open={open} onOpenChange={(v) => !v && onClose()}>
			<DialogContent showCloseButton={false} className="max-w-[460px] p-8 sm:rounded-[16px]">
				<DialogHeader className="mt-2">
					<DialogTitle className="text-center text-[22px] font-semibold text-[#2A3547]">
						{t("hire_modal.title")}
					</DialogTitle>
					<p className="text-center text-[15px] text-[#5A6A85] mt-4">
						{t("hire_modal.message", { name: candidateName })}
					</p>
				</DialogHeader>

				<DialogFooter className="flex w-full gap-4 sm:gap-4 sm:space-x-0 sm:justify-center border-t-0">
					<ActionButton
						variant="greyOutline"
						size="m"
						className="flex-1 py-2.5 font-medium border-gray-100 text-[#7C8B9D]"
						onClick={onClose}
						disabled={isLoading}
					>
						{t("hire_modal.cancel")}
					</ActionButton>
					<ActionButton
						variant="success"
						size="m"
						className="flex-1 py-2.5 font-medium"
						onClick={onConfirm}
						isLoading={isLoading}
					>
						{t("hire_modal.confirm")}
					</ActionButton>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};
