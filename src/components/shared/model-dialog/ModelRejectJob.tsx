import { ActionButton } from "@components/shared/ActionButtons";
import { ActionInputArea } from "@components/shared/ActionInputArea";
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@components/ui/Dialog";
import React from "react";
import { useTranslation } from "react-i18next";

interface ModelRejectJobProps {
	modelRejectJobOpen: boolean;
	setModelRejectJobOpen: React.Dispatch<React.SetStateAction<boolean>>;
	onRejectJob?: (reason: string) => void;
	onCloseModel?: () => void;
	isLoading?: boolean;
	error?: Error | null;
}

const ModelRejectJob = ({
	modelRejectJobOpen = false,
	setModelRejectJobOpen,
	onRejectJob = (_reason: string) => {},
	onCloseModel = () => {},
	isLoading = false,
	error,
}: ModelRejectJobProps) => {
	const { t } = useTranslation("request_detail");
	const [rejectionReason, setRejectionReason] = React.useState("");

	// Reset reason whenever the modal is opened
	React.useEffect(() => {
		if (modelRejectJobOpen) {
			setRejectionReason("");
		}
	}, [modelRejectJobOpen]);

	const RejectJob = () => {
		// Parent closes the modal on success; do not auto-close here
		onRejectJob(rejectionReason);
	};

	const onOpenChangeClose = () => {
		setModelRejectJobOpen(false);
		onCloseModel();
	};

	return (
		<Dialog open={modelRejectJobOpen} onOpenChange={onOpenChangeClose}>
			<DialogContent
				className="max-w-[90vw] md:max-w-[50vw] lg:max-w-[35vw] p-0 overflow-hidden rounded-3xl"
				showCloseButton={false}
			>
				<DialogHeader className="pt-4 sm:pt-6 pb-0">
					<DialogTitle className="mb-2 flex flex-col items-center">
						<p className="text-[16px] lg:text-[18px] font-medium text-black my-2">
							{t("model.reject_job.title")}
						</p>

						<div className="w-16 h-1 bg-error-red-icon rounded-full mb-4 mt-3" />

						<span className="text-[14px] lg-[16px] font-normal text-text-black-primary">
							{t("model.reject_job.description")}
						</span>
					</DialogTitle>

					<div className="">
						<ActionInputArea
							id="description"
							label={t("model.reject_job.label")}
							placeholder={t("model.reject_job.placeholder")}
							onChange={(e) => setRejectionReason(e.target.value)}
							value={rejectionReason}
							maxLength={250}
							limit={250}
						/>
					</div>
				</DialogHeader>

				<DialogFooter className="mx-8 py-6 px-0! border-t-0">
					<div className="grid grid-cols-2 w-full gap-8">
						<div className="col-span-1">
							<ActionButton
								className="w-full"
								label={"Cancel"}
								variant={"cancel"}
								onClick={onOpenChangeClose}
							/>
						</div>
						<div className="col-span-1">
							<ActionButton
								className="w-full"
								label={"Reject"}
								variant={"closeJob"}
								onClick={RejectJob}
								disabled={!rejectionReason.trim() || isLoading}
							/>
						</div>
					</div>
					{error && (
						<p className="mt-3 text-center text-error-red-icon text-[13px] font-medium">
							{error.message}
						</p>
					)}
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

ModelRejectJob.displayName = "ModelRejectJob";

export default ModelRejectJob;
