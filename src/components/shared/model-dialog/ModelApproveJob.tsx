import { ActionButton } from "@components/shared/ActionButtons";
import PackageCard from "@components/shared/PackageCard";
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@components/ui/Dialog";
import { usePackageQuery } from "@features/request-detail/hooks/usePackageQuery";
import { Divider } from "@mui/material";
import { PackagesAvailable } from "@services/packageService";
import { useUserContextStore } from "@stores/userContext";
import React from "react";

interface ModelApproveJobProps {
	modelApproveOpen: boolean;
	setModelApproveOpen: React.Dispatch<React.SetStateAction<boolean>>;
	requiredPositions?: number;
	publishGroup?: string;
	onApproveJob?: (packageSelect: PackagesAvailable | undefined) => void;
	onCloseModel?: () => void;
	isLoading?: boolean;
	error?: Error | null;
}

const ModelApproveJob = ({
	modelApproveOpen = false,
	setModelApproveOpen,
	requiredPositions = 0,
	publishGroup,
	onApproveJob = () => {},
	onCloseModel = () => {},
	isLoading = false,
	error,
}: ModelApproveJobProps) => {
	const [packageSelect, setPackageSelect] = React.useState<PackagesAvailable | undefined>();
	const userContextStore = useUserContextStore();
	const isSystemGroup = publishGroup === "system";
	const { data: packagesList } = usePackageQuery(
		Number(userContextStore.facilityId ?? 0),
		"",
		isSystemGroup,
	);

	// Reset selected package whenever the modal is opened
	React.useEffect(() => {
		if (modelApproveOpen) {
			setPackageSelect(undefined);
		}
	}, [modelApproveOpen]);

	const unlimited = packageSelect?.package.credits === -1;
	const hasPackages = packagesList.data.length > 0;
	const insufficientCredits =
		isSystemGroup &&
		!!packageSelect &&
		!unlimited &&
		packageSelect.creditsRemaining < requiredPositions;
	const canApprove = isSystemGroup ? hasPackages && !!packageSelect && !insufficientCredits : true;

	const handleApprove = () => {
		// Pass selected package only for system group; parent closes modal on success
		onApproveJob(isSystemGroup ? packageSelect : undefined);
	};

	const onOpenChangeClose = () => {
		setModelApproveOpen(false);
		setPackageSelect(undefined);
		onCloseModel();
	};

	return (
		<Dialog open={modelApproveOpen} onOpenChange={onOpenChangeClose}>
			<DialogContent
				className="max-w-[90vw] sm:max-w-2xl lg:max-w-4xl p-0 overflow-hidden rounded-3xl"
				showCloseButton={false}
			>
				<DialogHeader className="pt-4 sm:pt-6 pb-0 flex flex-col items-start">
					<DialogTitle className="mb-2">
						<p className="text-[16px] lg:text-[18px] font-medium text-black my-2">
							{isSystemGroup ? "Package & Approve Job Posting" : "Approve Job Posting"}
						</p>
						<span className="text-[14px] lg-[16px] font-medium text-gray-blue-300-hover">
							{isSystemGroup
								? "Select a package to deduct credits for this post. Job will go live instantly after creation."
								: "This job posting will be approved and go live instantly."}
						</span>
					</DialogTitle>
				</DialogHeader>

				<div className="my-2 mx-8">
					<Divider />
				</div>

				<div className="mx-8 overflow-auto mb-4 max-h-[50vh]">
					{isSystemGroup && (
						<>
							<PackageCard
								containerStack="max-h-[37vh]"
								data={packagesList.data}
								onClick={setPackageSelect}
							/>

							{!hasPackages && (
								<p className="text-center text-error-red-icon text-[14px] font-medium py-2">
									No packages available. Please contact your administrator.
								</p>
							)}

							<p className="mt-4 text-[14px] lg:text-[16px] font-medium text-black text-center">
								Credits will be deducted upon posting
							</p>

							<div className="mt-4 grid grid-cols-2 gap-4 md:gap-8">
								<div className="col-span-2 md:col-span-1 rounded-2xl bg-light-red-50 px-6 pt-2 pb-5">
									<p className="text-[12px] font-normal text-text-gray-medium">Credit Required</p>
									<p className="text-text-slate-gray text-[22px] md:text-[24px] font-semibold text-center mt-1">
										{requiredPositions}{" "}
										<span className="text-[16px] md:text-[18px] font-medium">credits</span>
									</p>
								</div>
								<div className="col-span-2 md:col-span-1 rounded-2xl bg-orange-50 px-6 pt-2 pb-5">
									<p className="text-[12px] font-normal text-text-gray-medium">Remaining Balance</p>
									<p className="text-text-slate-gray text-[22px] md:text-[24px] font-semibold text-center mt-1">
										{unlimited ? "Unlimited" : (packageSelect?.creditsRemaining ?? 0)}{" "}
										<span className="text-[16px] md:text-[18px] font-medium">
											{unlimited ? "" : "credits"}
										</span>
									</p>
								</div>
							</div>

							{insufficientCredits && (
								<p className="mt-3 text-center text-error-red-icon text-[13px] font-medium">
									Insufficient credits in selected package. Please choose a different package.
								</p>
							)}
						</>
					)}

					{error && (
						<p className="mt-3 text-center text-error-red-icon text-[13px] font-medium">
							{error.message}
						</p>
					)}
				</div>

				<DialogFooter className="mx-8 py-6 px-0!">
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
								label={"Approve"}
								variant={"primaryBlueMain"}
								onClick={handleApprove}
								disabled={!canApprove || isLoading}
							/>
						</div>
					</div>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

ModelApproveJob.displayName = "ModelApproveJob";

export default ModelApproveJob;
