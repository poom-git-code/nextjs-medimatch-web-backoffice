import { useEffect } from "react";
import { ShoppingBag } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useUserContextStore } from "@stores/userContext";
import { ListMyPackageStoreProvider, useListMyPackageStore } from "../hooks/useListMyPackageStore";
import { usePackagesAvailableQuery } from "../hooks/usePackagesAvailableQuery";
import { ModalViewAllMyPackage } from "../components/modal-dialog/ModalViewAllMyPackage";

const NavbarPackagesInner = () => {
	const { t } = useTranslation("credit_management");
	const userContextStore = useUserContextStore();
	const { data } = usePackagesAvailableQuery(Number(userContextStore.facilityId));
	const { setMyPackages, setOpenModal } = useListMyPackageStore();

	useEffect(() => {
		if (data) setMyPackages(data);
	}, [data]);

	return (
		<>
			<button
				onClick={() => setOpenModal(true)}
				className="flex items-center gap-2 text-[#3E87A8] hover:text-[#2d6a87] transition-colors font-semibold text-sm cursor-pointer"
			>
				<ShoppingBag className="size-5" strokeWidth={2} />
				<span>{t("my_package")}</span>
			</button>

			<ModalViewAllMyPackage />
		</>
	);
};

export const NavbarPackages = () => (
	<ListMyPackageStoreProvider>
		<NavbarPackagesInner />
	</ListMyPackageStoreProvider>
);
