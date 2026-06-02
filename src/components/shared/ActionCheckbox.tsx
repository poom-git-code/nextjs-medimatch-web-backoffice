"use client";

import * as React from "react";
import { Checkbox } from "@components/ui/Checkbox";
import { cn } from "@libs/utils/css";

interface ActionCheckboxProps extends React.ComponentProps<typeof Checkbox> {
	label?: string | React.ReactNode;
	description?: string; // เผื่อมีคำอธิบายตัวเล็กๆ ด้านล่าง
	required?: boolean;
}

const ActionCheckbox = ({
	label,
	description,
	required,
	id,
	className,
	variant = "primary",
	...props
}: ActionCheckboxProps) => {
	const generatedId = React.useId();
	const checkboxId = id || generatedId;

	return (
		<div className={cn("flex items-start gap-2.5 pt-1", className)}>
			<Checkbox id={checkboxId} variant={variant} {...props} />
			<div className="grid gap-1 leading-none">
				<label
					htmlFor={checkboxId}
					className="text-sm font-medium text-text-gray-body cursor-pointer! select-none"
				>
					{label}
					{required && <span className="ml-1 text-red-500 font-bold">*</span>}
				</label>
				{description && <p className="text-xs text-text-tertiary">{description}</p>}
			</div>
		</div>
	);
};

ActionCheckbox.displayName = "ActionCheckbox";

export { ActionCheckbox };
