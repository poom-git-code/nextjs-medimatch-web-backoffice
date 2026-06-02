import React from "react";
import { ActionChip } from "@components/shared/ActionChip";
import { useTranslation } from "react-i18next";
import { PackagesAvailable } from "@services/packageService";

interface PackageCardProps {
	data: PackagesAvailable;
}

const PackageCardCredit: React.FC<PackageCardProps> = ({ data }) => {
	const { t } = useTranslation("credit_management");
	const { package: pkg, creditsRemaining } = data;

	if (!data) return null;

	const isUnlimited = pkg.credits === -1 || pkg.credits === null;
	const progress = isUnlimited ? 100 : ((pkg.credits - creditsRemaining) / pkg.credits) * 100;
	const packageFullTime = Boolean(pkg.type === "FULLTIME");

	const remainingCreditsText: Record<string, string> = {
		FULLTIME: t("my_packace.card.remaining_ft"),
		PARTTIME: t("my_packace.card.remaining_pt"),
	};

	return (
		<div
			className="w-full sm:min-w-85 p-6 bg-white gap-4 sm:gap-0.5 flex flex-col items-stretch rounded-3xl!"
			style={{
				boxShadow: "0px 5px 12px 0px #0000001A",
				border: "1px solid #06B5ED",
			}}
		>
			<div className="basis-full min-w-0 flex flex-col justify-between items-start overflow-hidden">
				<div className="w-full">
					<p className="font-semibold text-[16px] text-text-neutral-gray-500 line-clamp-2 wrap-break-words">
						{pkg.name}
					</p>
					<div className="flex sm:block flex-row sm:flex-col justify-between">
						<ActionChip
							size={"credit_management"}
							value={packageFullTime ? "Full-Time" : "Part-Time"}
							variant={packageFullTime ? "primaryBlue" : "Verified"}
							className="mt-2"
						/>

						<p className="block sm:hidden font-semibold text-[18px] text-info-blue-primary mt-2">
							{isUnlimited ? t("unlimited") : `${creditsRemaining}/${pkg.credits}`}
						</p>
					</div>
				</div>
			</div>

			<div className="my-2 border-t border-divider-gray" />

			<div className="flex-1 min-w-0 flex flex-col justify-start">
				<div className="flex flex-row justify-between w-full mb-2">
					<p className="font-medium text-[16px] text-text-dark-blue-gray">
						{packageFullTime
							? t("my_packace.card.job_posts")
							: t("my_packace.card.hiring_position")}
					</p>
					<p className="font-medium text-[16px] text-text-dark-blue-gray ml-2">
						{isUnlimited
							? t("unlimited")
							: `${pkg.credits - creditsRemaining}/${pkg.credits}`}
					</p>
				</div>

				<div className="w-full">
					<div className="h-2 rounded-full bg-progress-track overflow-hidden">
						<div
							className="h-full rounded-full bg-info-blue-primary transition-all duration-300"
							style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

export default PackageCardCredit;
