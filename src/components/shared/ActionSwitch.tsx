"use client";

import { Switch, SwitchProps } from "@components/ui/Switch";
import { cn } from "@libs/utils/css";

interface ActionSwitchProps extends SwitchProps {
	label?: string; // หัวข้อด้านบน Switch
	description?: string;
	required?: boolean;
}

const ActionSwitch = ({
	label,
	description,
	required,
	className,
	fullWidth = true, // ส่วนใหญ่ในฟอร์มเราจะใช้เต็มความกว้าง
	...props
}: ActionSwitchProps) => {
	return (
		<div className={cn("space-y-2 pt-2", fullWidth ? "w-full" : "w-fit")}>
			{label && (
				<p className="text-[12px] font-normal text-[#535A61]">
					{label}
					{required && <span className="ml-1 text-red-500 font-bold">*</span>}
				</p>
			)}

			<Switch {...props} fullWidth={fullWidth} className={cn(className)} px="16px" />

			{description && <p className="text-xs text-text-tertiary">{description}</p>}
		</div>
	);
};

ActionSwitch.displayName = "ActionSwitch";

export { ActionSwitch };