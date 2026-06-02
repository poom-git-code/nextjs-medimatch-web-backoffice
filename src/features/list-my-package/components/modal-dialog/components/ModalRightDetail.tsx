import { useRolesOccupationQuery } from "@features/list-my-package/hooks/useRolesOccupationQuery";
import { LinearProgress } from "@mui/material";
import { PackagesAvailable } from "@services/packageService";
import { useTranslation } from "react-i18next";
import { CreditAllocation } from "./CreditAllocation";

export const ModalRightDetail = ({ selectedPackage }: { selectedPackage: PackagesAvailable }) => {
	const { t } = useTranslation("credit_management");
	const { data: roles } = useRolesOccupationQuery();

	const { creditsUsed, creditsTotal } = selectedPackage;
	const isUnlimited = creditsTotal === -1;
	const progress = isUnlimited ? 0 : (creditsUsed / creditsTotal) * 100;

	const usedCreditsText: Record<string, string> = {
		FULLTIME: t("my_packace.card.used_ft"),
		PARTTIME: t("my_packace.card.used_pt"),
	};

	const creditAllocation: Record<string, string> = {
		FULLTIME: t("model.job_postings", {
			credit: selectedPackage && selectedPackage.package.credits,
		}),
		PARTTIME: t("model.hiring_position", {
			credit: selectedPackage && selectedPackage.package.credits,
		}),
	};

	return (
		<div className="grid grid-cols-2 gap-8 mt-6 mb-6">
			<div>
				<p className="text-[16px] font-medium text-text-gray-blue mb-4">
					{usedCreditsText[selectedPackage.package.type]}
				</p>
				<div className="flex justify-between mb-1">
					<span className="font-medium text-sm text-text-gray-body">
						{selectedPackage.package.type === "FULLTIME"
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

				{selectedPackage.package.type === "FULLTIME" && (
					<>
						<p className="text-text-neutral-gray-500 font-medium text-[14px] mb-2 mt-3">
							{t("my_packace.card.cv_viewing_quota")}
						</p>

						<div className="grid grid-cols-12 gap-6">
							{selectedPackage.package.cvLimits.map((value, index) => {
								const rolesName = roles.find((role) => role.id === value.roleId)?.name;
								if (!rolesName) return null;
								const unlimitedCvLimit =
									value.cvLimit === -1
										? `${creditsUsed}/${t("unlimited")}`
										: `${creditsUsed}/${value.cvLimit}`;

								const ProgressCV = isUnlimited
									? 0
									: (creditsUsed / value.cvLimit) * 100;

								return (
									<div key={index} className="col-span-6">
										<div className="flex justify-between mb-1">
											<span className="font-medium text-sm text-text-gray-body">{rolesName}</span>
											<span className="font-semibold text-sm text-text-dark-blue-gray">
												{unlimitedCvLimit}
											</span>
										</div>
										<LinearProgress
											variant="determinate"
											value={ProgressCV}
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
					</>
				)}
			</div>

			<div>
				<p className="text-[16px] font-medium text-text-slate-gray mb-4">
					{t("model.credit_allocation")}
				</p>
				<CreditAllocation detail={creditAllocation[selectedPackage.package.type]} />

				{selectedPackage.package.type === "FULLTIME" && (
					<>
						{selectedPackage.package.cvLimits.map((value, index) => {
							const rolesName = roles.find((role) => role.id === value.roleId)?.name;
							if (!rolesName) return null;
							const unlimitedCvLimit =
								value.cvLimit === -1 ? t("unlimited") : selectedPackage.creditsRemaining;

							return (
								<CreditAllocation
									key={index}
									className="mt-2"
									detail={t("model.cv_views", {
										role: rolesName,
										credit: unlimitedCvLimit,
									})}
								/>
							);
						})}
					</>
				)}
			</div>
		</div>
	);
};
