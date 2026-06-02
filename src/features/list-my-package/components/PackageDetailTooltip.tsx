import { ActionChip } from "@components/shared/ActionChip";
import { LinearProgress } from "@mui/material";
import { PackagesAvailable } from "@services/packageService";
import { useTranslation } from "react-i18next";
import dayjs from "dayjs";
import { useRolesOccupationQuery } from "../hooks/useRolesOccupationQuery";

const PackageDetailTooltip = ({ data }: { data: PackagesAvailable }) => {
	const { t } = useTranslation("credit_management");
	const { package: pkg, creditsUsed, creditsTotal, activatedAt, expiresAt } = data;
	const isUnlimited = creditsTotal === -1;
	const progress = isUnlimited ? 0 : (creditsUsed / creditsTotal) * 100;
	const activatedDate = dayjs(activatedAt);
	const expiresDate = dayjs(expiresAt);
	const { data: roles } = useRolesOccupationQuery();

	const usedCreditsText: Record<string, string> = {
		FULLTIME: t("my_packace.card.used_ft"),
		PARTTIME: t("my_packace.card.used_pt"),
	};

	return (
		<div className="p-4 min-w-75 bg-white text-text-dark-blue-gray rounded-lg">
			<div className="flex justify-between items-start mb-2">
				<div className="flex flex-row">
					<p className="font-semibold text-[16px] text-text-neutral-gray-500 line-clamp-2 wrap-break-words mr-2">
						{pkg.name}
					</p>
					<ActionChip
						size={"credit_management"}
						value={pkg.type === "FULLTIME" ? "Full-Time" : "Part-Time"}
						variant={pkg.type === "FULLTIME" ? "primaryBlue" : "Verified"}
						className="py-1.5!"
					/>
				</div>
				<p className="font-bold! text-[18px] text-text-neutral-dark-blue ml-6">
					{isUnlimited ? t("unlimited") : `${creditsUsed}/${creditsTotal}`}
				</p>
			</div>

			<ActionChip
				size={"credit_management"}
				value={t("tooltip.package_duration", { Month: expiresDate.diff(activatedDate, "month") })}
				variant={"primarydarkblue"}
				className="mb-2.5 mt-1"
				classNameLabe="font-medium text-[12px]"
			/>

			<p className="text-sm text-info-blue-primary font-normal mb-3">{`${activatedDate.format("DD MMM YYYY")} - ${expiresDate.format(
				"DD MMM YYYY",
			)}`}</p>

			<div className="border-t border-neutral-gray-200 pt-3">
				<p className="text-text-neutral-gray-500 font-medium text-[14px] mb-2">
					{usedCreditsText[pkg.type]}
				</p>
				<div className="flex justify-between mb-1">
					<span className="font-medium text-sm">
						{pkg.type === "FULLTIME"
							? t("my_packace.card.job_posts")
							: t("my_packace.card.hiring_position")}
					</span>
					<span className="font-semibold text-sm mb-2">
						{isUnlimited
							? `${creditsUsed}/${t("unlimited")}`
							: `${creditsUsed}/${creditsTotal}`}
					</span>
				</div>
				<LinearProgress
					variant="determinate"
					value={progress}
					sx={{
						height: 8,
						borderRadius: 3,
						bgcolor: "#EFEFEF",
						"& .MuiLinearProgress-bar": { bgcolor: "#06B5ED" },
					}}
				/>

				{pkg.type === "FULLTIME" && (
					<>
						<p className="text-text-neutral-gray-500 font-medium text-[14px] mb-2 mt-3">
							{t("my_packace.card.cv_viewing_quota")}
						</p>

						{pkg.cvLimits && pkg.cvLimits.length > 0 && (
							<div className="grid grid-cols-12 gap-6">
								{pkg.cvLimits.map((value, index) => {
									const rolesName = roles.find((role) => role.id === value.roleId)?.name;
									if (!rolesName) return null;
									const unlimitedCvLimit =
										value.cvLimit === -1
											? `${creditsUsed}/${t("unlimited")}`
											: `${creditsUsed}/${value.cvLimit}`;

									return (
										<div key={index} className="col-span-6">
											<div className="flex justify-between mb-1">
												<span className="font-medium text-sm">{rolesName}</span>
												<span className="font-semibold text-sm">{unlimitedCvLimit}</span>
											</div>
											<LinearProgress
												variant="determinate"
												value={progress}
												sx={{
													height: 8,
													borderRadius: 3,
													bgcolor: "#EFEFEF",
													"& .MuiLinearProgress-bar": { bgcolor: "#06B5ED" },
												}}
											/>
										</div>
									);
								})}
							</div>
						)}
					</>
				)}
			</div>
		</div>
	);
};

export default PackageDetailTooltip;
