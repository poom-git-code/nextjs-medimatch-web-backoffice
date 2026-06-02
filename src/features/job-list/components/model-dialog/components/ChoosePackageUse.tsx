import { useTranslation } from "react-i18next";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { ActionButton } from "@components/shared/ActionButtons";
import { useJobListStore } from "@features/job-list/hooks/useJobListStore";
import FacilityPackageCard from "./FacilityPackageCard";
import React from "react";

const ChoosePackageUse = () => {
	const { t } = useTranslation("job_list");
	const { facilityPackages } = useJobListStore();

	const scrollRef = React.useRef<HTMLDivElement>(null);

	const handleScrollRight = () => {
		if (scrollRef.current) {
			scrollRef.current.scrollBy({
				left: 340,
				behavior: "smooth",
			});
		}
	};

	return (
		<div className="w-full space-y-4 overflow-hidden">
			{/* เพิ่ม overflow-hidden เพื่อกั้นพื้นที่หลัก */}
			<div className="flex flex-row items-center justify-between">
				<h3 className="text-text-black-primary font-medium text-[16px]">
					{t("model.choose_package_use")}
				</h3>

				{/* {facilityPackages && facilityPackages.data.length > 2 && (
					<ActionButton
						variant={"primaryText"}
						className="text-text-dark-blue-gray! sm:block hidden"
						size={"s"}
						style={{ minWidth: 3 }}
						onClick={handleScrollRight}
					>
						<ChevronRightIcon />
					</ActionButton>
				)} */}
			</div>

			<FacilityPackageCard data={facilityPackages?.data ?? []} />
		</div>
	);
};

ChoosePackageUse.displayName = "ChoosePackageUse";

export default ChoosePackageUse;
