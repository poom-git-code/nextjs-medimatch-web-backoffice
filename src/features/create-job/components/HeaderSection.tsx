import { useTranslation } from "react-i18next";
import { useCreateJobStore } from "../hooks/useCreateJobStore";
import { packageTypeName } from "@shared/types/packageType";
import { Roles } from "@shared/types/roles";
import { ActionChip } from "@components/shared/ActionChip";
import { useRequireRoles } from "@hooks/useRequireRoles";

const HeaderSection = () => {
	const { t } = useTranslation("create_job");
	const { packagePartTime, form } = useCreateJobStore();
	const { isAllowed: isPartnerAdmin } = useRequireRoles([Roles.PARTNER_ADMIN], false);
	const { isAllowed: isSupervisor } = useRequireRoles([Roles.SUPERVISOR], false);

	let packageType = packageTypeName["PARTTIME"];
	if (isPartnerAdmin && packagePartTime) {
		packageType = packageTypeName[packagePartTime.package.type] ?? packageTypeName["PARTTIME"];
	}

	return (
		<>
			<div className="flex flex-row items-center justify-between pt-1">
				<h1 className="font-semibold text-[18px] text-black">
					{t("create_job")}{" "}
					<span className="text-text-gray-body text-[16px] font-normal">({packageType})</span>
				</h1>
			</div>

			{isSupervisor && (
				<div className="pt-2 flex flex-wrap gap-2">
					{form.departmentName && (
						<ActionChip
							value={`${t("department_name")} : ${form.departmentName}`}
							size={"credit_management"}
							variant="Verified"
						/>
					)}
					{form.unitType && (
						<ActionChip
							value={`${t("unit_type")} : ${form.unitType}`}
							size={"credit_management"}
							variant="Unverified"
						/>
					)}
					{form.unit && (
						<ActionChip
							value={`${t("unit")} : ${form.unit}`}
							size={"credit_management"}
							variant="Unverified"
						/>
					)}
					{form.subUnit && form.subUnit.length > 0 && (
						<ActionChip
							value={`${t("sub_unit")} : ${form.subUnit.join(", ")}`}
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
