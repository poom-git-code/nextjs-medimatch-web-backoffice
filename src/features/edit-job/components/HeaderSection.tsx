import { useTranslation } from "react-i18next";
import { useEditJobStore } from "../hooks/useEditJobStore";
import { packageTypeName } from "@shared/types/packageType";
import { ActionChip } from "@components/shared/ActionChip";

const HeaderSection = () => {
	const { t } = useTranslation("edit_job");
	const { jobDetail } = useEditJobStore();

	const packageType = `(${packageTypeName["PARTTIME"]})`;

	return (
		<>
			<div className="flex flex-row items-center justify-between pt-1">
				<h1 className="font-semibold text-[18px] text-black">
					{t("edit_job")}{" "}
					<span className="text-text-gray-body text-[16px] font-normal">{packageType}</span>
				</h1>
				{(jobDetail?.jobCode ?? jobDetail?.id) && (
					<p className="text-text-gray-body text-[14px]">
						{t("job_id", { code: jobDetail.jobCode ?? jobDetail.id })}
					</p>
				)}
			</div>

			{jobDetail?.department && (
				<div className="pt-2 flex flex-wrap gap-2">
					{jobDetail.department.name && (
						<ActionChip
							value={`${t("department_name")} : ${jobDetail.department.name}`}
							size={"credit_management"}
							variant="Verified"
						/>
					)}
					{jobDetail.department.unitType && (
						<ActionChip
							value={`${t("unit")} : ${jobDetail.department.unitType}`}
							size={"credit_management"}
							variant="Unverified"
						/>
					)}
					{jobDetail.workingUnit && (
						<ActionChip
							value={`${t("sub_unit")} : ${jobDetail.workingUnit}`}
							size={"credit_management"}
							variant="Unverified"
						/>
					)}
				</div>
			)}
		</>
	);
};

HeaderSection.displayName = "HeaderSection";

export { HeaderSection };
