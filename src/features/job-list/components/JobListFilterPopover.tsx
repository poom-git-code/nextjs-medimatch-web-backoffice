import React from "react";
import { useTranslation } from "react-i18next";
import { Popover, PopoverContent, PopoverTrigger } from "@components/ui/Popover";
import { ActionButton } from "@components/shared/ActionButtons";
import { ActionSelect, Option } from "@components/shared/ActionSelect";
import { IconFilter } from "@assets/icons/Filter";
import { useDepartmentDrownQuery } from "@features/credit-management/hooks/useDepartmentDrownQuery";
import { useUserContextStore } from "@stores/userContext";
import { useRequireRoles } from "@hooks/useRequireRoles";
import { useJobListStore } from "../hooks/useJobListStore";
import { Roles } from "@shared/types/roles";

const JobListFilterPopover = () => {
	const { t } = useTranslation("job_list");
	const [open, setOpen] = React.useState(false);

	const userContextStore = useUserContextStore();
	const { isAllowed: isSupervisor } = useRequireRoles([Roles.SUPERVISOR], false);
	const { departmentId, setDepartmentId } = useJobListStore();
	const { data: departments } = useDepartmentDrownQuery(userContextStore.facilityId ?? 0);

	// spec BR-06 / ui v1.1: only auto-force dept for a Supervisor managing a single department.
	// Partner Admin always gets cross-department access even if facility has 1 dept.
	const shouldForceSingleDepartment = isSupervisor && departments.length === 1;

	React.useEffect(() => {
		if (shouldForceSingleDepartment && departmentId === 0) {
			setDepartmentId(departments[0].id);
		}
	}, [shouldForceSingleDepartment, departments, departmentId, setDepartmentId]);

	const [tempDepartmentId, setTempDepartmentId] = React.useState<string>(
		departmentId > 0 ? departmentId.toString() : "all",
	);

	React.useEffect(() => {
		if (open) {
			setTempDepartmentId(departmentId > 0 ? departmentId.toString() : "all");
		}
	}, [open, departmentId]);

	const departmentOptions: Option[] = [
		{ label: t("filter.all"), value: "all" },
		...departments.map((dept) => ({
			label: dept.name,
			value: dept.id.toString(),
		})),
	];

	const handleApply = () => {
		const parsed = parseInt(tempDepartmentId, 10);
		setDepartmentId(isNaN(parsed) ? 0 : parsed);
		setOpen(false);
	};

	const handleClear = () => {
		setTempDepartmentId("all");
		setDepartmentId(0);
		setOpen(false);
	};

	return (
		<Popover
			open={open}
			onOpenChange={(newOpen) => {
				if (shouldForceSingleDepartment && newOpen) return;
				setOpen(newOpen);
			}}
		>
			<PopoverTrigger asChild>
				<ActionButton
					variant="normal"
					className="px-4 h-10! bg-white hover:bg-gray-50 flex items-center gap-2 border border-gray-300 rounded-lg text-sm text-text-gray-body"
					disabled={shouldForceSingleDepartment}
				>
					<IconFilter className="w-4 h-4" />
					<span>{t("filter.filter")}</span>
				</ActionButton>
			</PopoverTrigger>
			<PopoverContent align="end" className="w-80 p-4 rounded-xl shadow-lg bg-white drop-shadow-lg">
				<p className="font-semibold text-[18px] text-text-neutral-gray-500 mb-3">
					{t("filter.filter_title")}
				</p>
				<hr className="mb-3 border border-neutral-gray-300" />

				{/* Department */}
				<div className="mb-4">
					<ActionSelect
						label={t("filter.department")}
						placeholder={t("filter.department")}
						value={tempDepartmentId}
						onValueChange={setTempDepartmentId}
						options={departmentOptions}
					/>
				</div>

				<div className="flex justify-end gap-2">
					<ActionButton variant="primaryOutline" className="px-6" onClick={handleClear}>
						{t("filter.clear")}
					</ActionButton>
					<ActionButton onClick={handleApply} className="px-6">
						{t("filter.apply")}
					</ActionButton>
				</div>
			</PopoverContent>
		</Popover>
	);
};

JobListFilterPopover.displayName = "JobListFilterPopover";

export { JobListFilterPopover };
