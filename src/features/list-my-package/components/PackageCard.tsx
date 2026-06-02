import React from "react";
import { LinearProgress } from "@mui/material";
import { ActionChip } from "@components/shared/ActionChip";
import { useTranslation } from "react-i18next";
import { PackagesAvailable } from "@services/packageService";
import { useRolesOccupationQuery } from "../hooks/useRolesOccupationQuery";

interface PackageCardProps {
	data: PackagesAvailable;
}

const PackageCard: React.FC<PackageCardProps> = ({ data }) => {
	const { t } = useTranslation("credit_management");
	const { data: roles } = useRolesOccupationQuery();

	if (!data) return null;

	const { package: pkg, creditsUsed, creditsTotal } = data;
	const isUnlimited = creditsTotal === -1;
	const progress = isUnlimited ? 0 : (creditsUsed / creditsTotal) * 100;
	const packageFullTime = pkg.type === "FULLTIME";

	const usedCreditsText: Record<string, string> = {
		FULLTIME: t("my_packace.card.used_ft"),
		PARTTIME: t("my_packace.card.used_pt"),
	};

	return (
		<div
			className="w-full sm:min-w-85 p-6 bg-white gap-4 sm:gap-0.5 flex flex-col sm:flex-row items-stretch"
			style={{
				boxShadow: "0px 5px 12px 0px #0000001A",
				border: "1px solid #F0F0F0",
				borderRadius: "10px",
			}}
		>
			<div className="basis-full sm:basis-[40%] min-w-0 flex flex-col justify-between items-start overflow-hidden">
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
							{isUnlimited ? t("unlimited") : `${creditsUsed}/${creditsTotal}`}
						</p>
					</div>
				</div>

				<p className="hidden sm:block font-semibold text-[18px] text-info-blue-primary mt-2">
					{isUnlimited ? t("unlimited") : `${creditsUsed}/${creditsTotal}`}
				</p>
			</div>

			<div className="hidden sm:block w-px bg-neutral-gray-300 mx-2" />
			<div className="block sm:hidden h-px w-full bg-neutral-gray-300 my-1" />

			<div className="flex-1 min-w-0 flex flex-col justify-start">
				<div className="text-left mb-2">
					<span className="text-text-neutral-gray-500 font-medium text-[14px] block mb-1">
						{isUnlimited
							? packageFullTime
								? t("my_packace.card.cv_viewing_quota")
								: usedCreditsText[pkg.type]
							: usedCreditsText[pkg.type]}
					</span>

					<div className="flex flex-col mt-1">
						{!isUnlimited && (
							<div className="flex flex-row justify-between w-full">
								<p className="font-medium text-[16px] text-text-dark-blue-gray">
									{packageFullTime
										? t("my_packace.card.job_posts")
										: t("my_packace.card.hiring_position")}
								</p>
								<p className="font-medium text-[16px] text-text-dark-blue-gray ml-2">
									{`${creditsUsed}/${creditsTotal}`}
								</p>
							</div>
						)}

						{isUnlimited && !packageFullTime && (
							<div className="flex flex-row justify-between w-full">
								<p className="font-medium text-[16px] text-text-dark-blue-gray">
									{t("my_packace.card.hiring_position")}
								</p>
								<p className="font-medium text-[16px] text-text-dark-blue-gray ml-2">
									{`${creditsUsed}/${t("unlimited")}`}
								</p>
							</div>
						)}

						{isUnlimited &&
							packageFullTime &&
							pkg.cvLimits &&
							pkg.cvLimits.length > 0 &&
							roles &&
							roles.length > 0 && (
								<div className="flex flex-col w-full">
									{pkg.cvLimits.map((value, index) => {
										const rolesName = roles.find((role) => role.id === value.roleId)?.name;
										if (!rolesName) return null;

										return (
											<div key={index} className="flex flex-row justify-between mt-1 w-full gap-2">
												<p className="font-medium text-[16px] text-text-gray-body truncate">
													{rolesName}
												</p>
												<p className="font-medium text-[16px] text-text-dark-blue-gray whitespace-nowrap">
													{value.cvLimit === -1 ? t("unlimited") : value.cvLimit}
												</p>
											</div>
										);
									})}
								</div>
							)}
					</div>
				</div>

				{!isUnlimited && (
					<div className="w-full">
						<LinearProgress
							variant="determinate"
							value={progress}
							sx={{
								height: 8,
								borderRadius: 4,
								bgcolor: "#EFEFEF",
								"& .MuiLinearProgress-bar": {
									bgcolor: "#06B5ED",
									borderRadius: 4,
								},
							}}
						/>
					</div>
				)}

				{isUnlimited && !packageFullTime && (
					<div className="w-full">
						<LinearProgress
							variant="determinate"
							value={progress}
							sx={{
								height: 8,
								borderRadius: 4,
								bgcolor: "#EFEFEF",
								"& .MuiLinearProgress-bar": {
									bgcolor: "#06B5ED",
									borderRadius: 4,
								},
							}}
						/>
					</div>
				)}
			</div>
		</div>
	);
};

export default PackageCard;
