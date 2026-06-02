import { Popover, Divider, Box } from "@mui/material";
import { ActionButton } from "@components/shared/ActionButtons";
import { useTranslation } from "react-i18next";
import { ActionDropdownCustom } from "@components/shared/ActionDropdown";
import { ActionCheckbox } from "@components/shared/ActionCheckbox";
import { useDepartmentDrownQuery } from "@features/credit-management/hooks/useDepartmentDrownQuery";
import { useUserContextStore } from "@stores/userContext";
import React from "react";
import { PackageType } from "@shared/types/packageType";

export interface FilterListStoreProps {
	useFilterListStore: () => FilterListStore;
}

export interface FilterListStore {
	anchorEl: HTMLElement | null;
	setAnchorEl: React.Dispatch<React.SetStateAction<HTMLElement | null>>;
	jobTypes: { fullTime: boolean; partTime: boolean };
	setJobTypes: React.Dispatch<React.SetStateAction<{ fullTime: boolean; partTime: boolean }>>;
	departmentsId: string;
	setDepartmentsId: React.Dispatch<React.SetStateAction<string>>;
	jobTypeName: PackageType;
	setJobTypeName: React.Dispatch<React.SetStateAction<PackageType>>;
}

export const FilterPopover = ({ useFilterListStore }: FilterListStoreProps) => {
	const { t } = useTranslation("credit_management");
	const {
		anchorEl,
		setAnchorEl,
		// ดึงเฉพาะ Action ที่ใช้เซ็ตค่าจริงใน Store หลัง Apply
		setJobTypes,
		setDepartmentsId,
		setJobTypeName,
		// ดึงค่าปัจจุบันมาเป็น Initial Value ให้ Local State
		jobTypes: currentJobTypes,
		departmentsId: currentDeptId,
	} = useFilterListStore();

	const open = Boolean(anchorEl);

	const userContextStore = useUserContextStore();
	const { data } = useDepartmentDrownQuery(userContextStore.facilityId || 0);

	// 1. สร้าง Local State เพื่อพักค่าที่ผู้ใช้เลือกไว้ชั่วคราว (Draft)
	const [tempDeptId, setTempDeptId] = React.useState<string>(currentDeptId ?? "");
	const [tempJobTypes, setTempJobTypes] = React.useState(currentJobTypes);
	const [tempJobTypeName, setTempJobTypeName] = React.useState<PackageType>("");

	// ซิงค์ค่า Local State กับ Store เมื่อเปิด Popover ขึ้นมาใหม่
	React.useEffect(() => {
		if (anchorEl) {
			setTempDeptId(currentDeptId ?? "");
			setTempJobTypes(currentJobTypes);
		}
	}, [anchorEl, currentDeptId, currentJobTypes]);

	const handleApply = () => {
		// 2. เมื่อกด Apply ค่อยนำค่าจาก Local State ไปเซ็ตลง Store จริง
		setDepartmentsId(tempDeptId);
		setJobTypes(tempJobTypes);
		setJobTypeName(tempJobTypeName);
		setAnchorEl(null);
	};

	const handleClose = () => {
		setAnchorEl(null);
		// ไม่ต้องทำอะไรกับ Store เพราะเราไม่ได้เซ็ตค่าลงไปตั้งแต่แรก
	};

	const departments = data.map((dept) => ({
		label: dept.name,
		value: dept.id.toString(),
	}));

	return (
		<Popover
			open={open}
			anchorEl={anchorEl}
			onClose={handleClose}
			anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
			transformOrigin={{ vertical: "top", horizontal: "right" }}
			slotProps={{
				paper: {
					sx: {
						minWidth: { sm: 320, md: 400 },
						p: 3,
						borderRadius: "12px",
						mt: 1.5,
						boxShadow: "0px 8px 24px rgba(0, 0, 0, 0.12)",
					},
				},
			}}
		>
			<p className="font-semibold mb-3.5 text-text-neutral-gray-500 text-[18px]">
				{t("filter.filter_title")}
			</p>

			<Divider />

			{/* Department Select */}
			<div className="mb-4 mt-2.5">
				<ActionDropdownCustom
					title="Select Department"
					label="Department"
					items={departments}
					// value={`${departmentsId}`}
					value={tempDeptId}
					className="w-full"
					// onSelect={(e) => setDepartmentsId(e)}
					onSelect={(val) => setTempDeptId(val)}
				/>
			</div>

			{/* Job Type Checkboxes */}
			<p className="text-text-gray-blue font-medium text-[14px]">{t("filter.job_type")}</p>

			<div className="flex flex-col gap-0.5 mb-4 pl-4">
				<ActionCheckbox
					label="Part-Time"
					className="mt-3"
					// checked={jobTypes.partTime}
					// onClick={() => {
					// 	setJobTypes({ fullTime: false, partTime: !jobTypes.partTime });
					// 	setJobTypeName("PARTTIME");
					// }}
					checked={tempJobTypes.partTime}
					onClick={() => {
						setTempJobTypes({ fullTime: false, partTime: !tempJobTypes.partTime });
						setTempJobTypeName(!tempJobTypes.partTime ? "PARTTIME" : "");
					}}
				/>
				<ActionCheckbox
					label="Full-Time"
					className="mt-3"
					// checked={jobTypes.fullTime}
					// onClick={() => {
					// 	setJobTypes({ partTime: false, fullTime: !jobTypes.fullTime });
					// 	setJobTypeName("FULLTIME");
					// }}
					checked={tempJobTypes.fullTime}
					onClick={() => {
						setTempJobTypes({ partTime: false, fullTime: !tempJobTypes.fullTime });
						setTempJobTypeName(!tempJobTypes.fullTime ? "FULLTIME" : "");
					}}
				/>
			</div>

			{/* Apply Button */}
			<Box display="flex" justifyContent="flex-end">
				<ActionButton
					label="Apply"
					variant={"primaryNormal"}
					onClick={handleApply}
					className="bg-primary-active-500 text-white px-8 py-2 rounded-lg font-bold"
				/>
			</Box>
		</Popover>
	);
};
