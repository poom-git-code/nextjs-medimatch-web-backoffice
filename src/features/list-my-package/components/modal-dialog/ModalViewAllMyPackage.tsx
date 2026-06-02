import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@components/ui/Dialog";
import { useListMyPackageStore } from "../../hooks/useListMyPackageStore";
import { ActionButton } from "@components/shared/ActionButtons";
import { useTranslation } from "react-i18next";
import { Box, Divider, Stack } from "@mui/material";
import { PackagesAvailable } from "@services/packageService";
import PackageCard from "../PackageCard";
import React from "react";
import { ModalLeftDetail } from "./components/ModalLeftDetail";
import { ModalRightDetail } from "./components/ModalRightDetail";
import { ModalDetailMobile } from "./components/ModalDetailMobile";

export const ModalViewAllMyPackage = () => {
	const { openModal, setOpenModal, myPackages } = useListMyPackageStore();
	const { t } = useTranslation("credit_management");
	const [selectedPackage, setSelectedPackage] = React.useState<PackagesAvailable | null>(null);

	React.useEffect(() => {
		if (myPackages.length > 0 && !selectedPackage) {
			setSelectedPackage(null);
		}
	}, [myPackages, selectedPackage]);

	if (myPackages.length === 0) return null;

	const onClose = () => setOpenModal(false);

	return (
		<Dialog open={openModal} onOpenChange={onClose}>
			<DialogContent
				className="max-w-[95vw] sm:max-w-2xl lg:max-w-6xl p-0 overflow-hidden rounded-3xl"
				showCloseButton={false}
			>
				<DialogHeader className="pt-4 sm:pt-6 pb-0 flex flex-col items-start">
					<DialogTitle className="text-info-blue-primary-main text-[20px] sm:text-2xl font-bold mb-2">
						{t("my_package")}
					</DialogTitle>
				</DialogHeader>

				<div className="flex flex-col lg:flex-row w-full h-full max-h-[70vh] lg:max-h-150 overflow-hidden">
					<div className="w-full pt-4 lg:w-[40%] overflow-y-auto px-6 lg:pl-10 lg:pr-4 border-r-0 lg:border-r border-[#D8D8D8]">
						<Stack direction="column" spacing={3} className="pb-6">
							{myPackages.map((item, index) => (
								<>
									<Box
										key={index}
										onClick={() => setSelectedPackage(item)}
										sx={{
											cursor: "pointer",
											borderRadius: "10px",
											transition: "0.2s",
											border:
												selectedPackage?.id === item.id
													? "2px solid #06B5ED"
													: "2px solid transparent",
											transform: selectedPackage?.id === item.id ? "scale(1.02)" : "scale(1)",
										}}
									>
										<PackageCard data={item} />
									</Box>

									{selectedPackage?.id === item.id && (
										<div className="lg:hidden flex">
											<ModalDetailMobile key={index} selectedPackage={selectedPackage} />
										</div>
									)}
								</>
							))}
						</Stack>
					</div>

					{selectedPackage && (
						<div className="hidden lg:flex flex-1 flex-col overflow-y-auto px-10">
							<div className="pt-6 pb-4">
								<ModalLeftDetail selectedPackage={selectedPackage} />
								<Divider sx={{ borderColor: "#D8D8D8" }} />
								<ModalRightDetail selectedPackage={selectedPackage} />
							</div>
						</div>
					)}
				</div>

				<DialogFooter className="flex flex-row gap-4 p-2 sm:p-5 pt-0 border-none justify-end">
					<ActionButton
						onClick={onClose}
						label={t("action_button.close")}
						variant="primaryOutline"
						className="flex-1 h-10 sm:h-12 text-[16px] sm:text-[18px] rounded-lg border-text-primary text-text-primary max-w-22.75"
					/>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};
