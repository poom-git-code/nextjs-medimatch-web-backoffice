"use client";

import { cn } from "@libs/utils/css";
import { ActionCheckbox } from "./ActionCheckbox";
import React from "react";

interface CheckboxOption {
	label: string | React.ReactNode;
	value: string;
}

interface ActionCheckboxGroupProps {
	label?: string; // หัวข้อใหญ่ของกลุ่ม
	options: CheckboxOption[];
	value: string[]; // ค่าที่ถูกเลือก (Array of strings)
	onChange: (newValue: string[]) => void;
	required?: boolean;
	className?: string;
	orientation?: "horizontal" | "vertical"; // เลือกการจัดวาง
	CheckboxProp?: React.ComponentProps<typeof ActionCheckbox>;
}

export const ActionCheckboxGroup = ({
	label,
	options,
	value = [],
	onChange,
	required,
	className,
	orientation = "vertical",
	CheckboxProp,
}: ActionCheckboxGroupProps) => {
	const handleCheckboxChange = (optionValue: string, checked: boolean) => {
		if (checked) {
			// ถ้าติ๊กถูก ให้เพิ่มค่าเข้าไปใน Array
			onChange([...value, optionValue]);
		} else {
			// ถ้าเอาติ๊กออก ให้กรองค่านั้นออก
			onChange(value.filter((val) => val !== optionValue));
		}
	};

	return (
		<div className={cn("space-y-3", className)}>
			{label && (
				<p className="text-[12px] font-normal text-text-gray-body mb-0!">
					{label}
					{required && <span className="ml-1 text-red-500 font-bold">*</span>}
				</p>
			)}
			<div
				className={cn("flex gap-4", orientation === "vertical" ? "flex-col" : "flex-row flex-wrap")}
			>
				{options.map((option) => (
					<ActionCheckbox
						key={option.value}
						label={option.label}
						checked={value.includes(option.value)}
						onCheckedChange={(checked) => handleCheckboxChange(option.value, checked as boolean)}
						{...CheckboxProp}
					/>
				))}
			</div>
		</div>
	);
};
