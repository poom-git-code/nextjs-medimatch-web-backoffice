import { ActionChip } from "@components/shared/ActionChip";
import { formatDateLong, formatDateLongWithTime } from "@libs/utils/formatters";
import { PackagesAvailable } from "@services/packageService";
import dayjs from "dayjs";
import { useTranslation } from "react-i18next";

export const ModalLeftDetail = ({ selectedPackage }: { selectedPackage: PackagesAvailable }) => {
	const { t } = useTranslation("credit_management");

	const { creditsUsed, creditsTotal } = selectedPackage;
	const isUnlimited = creditsTotal === -1;

	return (
		<div className="flex justify-between items-start mb-6">
			<div>
				<div className="flex items-center gap-2 mb-1">
					<h2 className="text-2xl font-semibold text-text-slate-gray">
						{selectedPackage.package.name}
					</h2>
					<ActionChip
						size={"credit_management"}
						value={selectedPackage.package.type === "FULLTIME" ? "Full-Time" : "Part-Time"}
						variant={selectedPackage.package.type === "FULLTIME" ? "primaryBlue" : "Verified"}
						className="py-1.5!"
					/>
				</div>
				<p className="text-text-gray-blue! font-normal text-sm mt-2">
					{t("model.created_on", {
						date: formatDateLongWithTime(new Date(selectedPackage.activatedAt)),
					})}
				</p>
			</div>

			<div className="text-right">
				<p className="text-3xl font-black text-text-dark-blue-gray">{`${creditsUsed}/${isUnlimited ? t("unlimited") : creditsTotal}`}</p>
				<ActionChip
					size={"credit_management"}
					value={t("tooltip.package_duration", {
						Month: dayjs(selectedPackage.expiresAt).diff(
							dayjs(selectedPackage.activatedAt),
							"month",
						),
					})}
					variant={"primarydarkblue"}
					className="mb-2.5 mt-1"
					classNameLabe="font-medium text-[12px]"
				/>
				<p className="text-sm text-info-blue-primary font-normal mb-3">{`${formatDateLong(new Date(selectedPackage.activatedAt))} - ${formatDateLong(new Date(selectedPackage.expiresAt))}`}</p>
			</div>
		</div>
	);
};
