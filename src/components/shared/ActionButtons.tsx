"use client";

import * as React from "react";
import { cn } from "@libs/utils/css";
import { Button } from "@components/ui/Button";
import { Loader2 } from "lucide-react";

interface ActionButtonProps extends React.ComponentProps<typeof Button> {
	label?: string;
	isLoading?: boolean;
	disabled?: boolean;
}

// ปุ่มหลัก
const ActionButton = React.forwardRef<HTMLButtonElement, ActionButtonProps>(
	(
		{
			className,
			label = "ยืนยัน",
			children,
			isLoading,
			variant = "primary",
			disabled,
			size = "l",
			...props
		},
		ref,
	) => {
		return (
			<Button
				ref={ref}
				variant={variant}
				className={cn("min-w-25 border-sm", className)}
				size={size}
				disabled={isLoading || disabled}
				{...props}
			>
				{children || label}
				{isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
			</Button>
		);
	},
);
ActionButton.displayName = "ActionButton";

export { ActionButton };
