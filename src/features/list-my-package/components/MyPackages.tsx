import { ActionButton } from "@components/shared/ActionButtons";
import { Stack } from "@mui/material";
import { PackagesAvailable } from "@services/packageService";
import { useUserContextStore } from "@stores/userContext";
import { usePackagesAvailableQuery } from "../hooks/usePackagesAvailableQuery";
import { LoadingSpin } from "@components/ui/LoadingSpin";
import { useTranslation } from "react-i18next";
import PackageCard from "./PackageCard";
import { useListMyPackageStore } from "../hooks/useListMyPackageStore";
import { useEffect } from "react";
import { IconInformationCircleContained } from "@assets/icons/InformationCircleContained";

const MyPackages = () => {
	const userContextStore = useUserContextStore();
	const { t } = useTranslation("credit_management");
	const { data, isLoading, error } = usePackagesAvailableQuery(Number(userContextStore.facilityId));
	const { setMyPackages, setOpenModal } = useListMyPackageStore();

	useEffect(() => {
		if (data) setMyPackages(data);
	}, [data]);

	if (isLoading)
		return (
			<div className="flex justify-center items-start h-screen pt-5">
				<LoadingSpin className="w-15 h-15 text-primary-active-500" />
			</div>
		);
	if (error) return <div>Error: {error.message}</div>;
	if (!data) return null;

	const hasPackages = data.length > 0;

	return (
		<div className="p-4 sm:p-1 rounded-3xl">
			<div className="flex justify-between items-center mb-4 sm:mb-0.75">
				<h5 className="text-xl sm:text-2xl font-semibold text-info-blue-primary truncate">
					{t("my_package")}
				</h5>
				<ActionButton
					variant="primaryNormal"
					className="font-semibold text-primary-active-500 bg-transparent hover:bg-transparent hover:text-primary-active-500-hover shadow-none text-sm sm:text-base"
					onClick={() => setOpenModal(true)}
				>
					{t("view_all")}
				</ActionButton>
			</div>

			{hasPackages ? (
				<Stack
					direction={{ xs: "column", sm: "row" }}
					spacing={3}
					sx={{
						overflowX: { xs: "visible", sm: "auto" },
						pb: 2,
						alignItems: "stretch",
						"&::-webkit-scrollbar": { height: "6px" },
						"&::-webkit-scrollbar-thumb": { bgcolor: "#E0E0E0", borderRadius: "10px" },
						"& > *": {
							width: { xs: "100%", sm: "auto" },
							minWidth: { xs: "100%", sm: "340px" },
						},
					}}
				>
					{data.slice(0, 3).map((item: PackagesAvailable) => (
						<div key={item.id} className="w-full sm:min-w-85 gap-4 sm:gap-0.5 flex items-stretch">
							<PackageCard data={item} />
						</div>
					))}
				</Stack>
			) : (
				<div className="rounded-lg p-6 sm:p-8 flex flex-col items-center justify-center gap-4 py-12 sm:py-16">
					<IconInformationCircleContained color="#535A61" className="w-10 h-10 sm:w-10 sm:h-10" />
					<p className="text-center text-text-gray-body text-sm sm:text-base font-medium">
						{t("no_active_package")}
					</p>
				</div>
			)}
		</div>
	);
};

MyPackages.displayName = "MyPackages";

export { MyPackages };
