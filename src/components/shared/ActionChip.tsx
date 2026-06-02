"use client";

import * as React from "react";
import { Chip } from "@components/ui/Chip";
import { cn } from "@libs/utils/css";

interface ActionChipProps extends React.ComponentProps<typeof Chip> {}

export const ActionChip = ({
	className,
	variant = "outlinePrimary",
	size = "s",
	removable = false,
	...props
}: ActionChipProps) => {
	return (
		<Chip
			variant={variant}
			size={size}
			removable={removable}
			className={cn(
				"cursor-default rounded-2xl p-4",
				props.onClick && "cursor-pointer active:scale-95", // ถ้ามี onClick ให้แสดงเป็นปุ่มกด
				className,
			)}
			{...props}
		/>
	);
};
