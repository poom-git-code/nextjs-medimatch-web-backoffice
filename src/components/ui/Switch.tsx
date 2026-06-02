"use client";

import * as React from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";
import { cn } from "@libs/utils/css";

export interface SwitchProps extends React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root> {
	leftLabel?: string;
	rightLabel?: string;
	fullWidth?: boolean;
	px?: string;
	switchClassName?: string;
}

const Switch = React.forwardRef<React.ElementRef<typeof SwitchPrimitives.Root>, SwitchProps>(
	(
		{ className, leftLabel, rightLabel, fullWidth = false, px = "12px", switchClassName, ...props },
		ref,
	) => {
		const checked = props.checked || props.defaultChecked || false;

		const handleCheckedChange = (checked: boolean) => {
			if (!props.onCheckedChange) return;
			props.onCheckedChange(checked);
		};

		return (
			<div
				className={cn(
					"flex items-center justify-center rounded-full bg-[#EDEDF5] p-1 h-full",
					fullWidth ? "w-full" : "w-fit",
					className,
				)}
			>
				<SwitchPrimitives.Root
					className={cn(
						"relative inline-flex h-full w-full cursor-pointer items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
						"bg-transparent",
						switchClassName,
					)}
					{...props}
					ref={ref}
					onCheckedChange={handleCheckedChange}
				>
					<div
						className={cn(
							"absolute left-0 top-0 h-full w-1/2 transform rounded-full shadow-xs bg-white transition-transform duration-300 ease-in-out",
							checked ? "translate-x-full" : "translate-x-0",
						)}
					/>
					<div
						className="relative z-10 flex h-full w-full items-center justify-between px-3"
						style={{ paddingInline: px }}
					>
						<span
							className={cn(
								"flex items-center justify-center text-sm font-semibold transition-colors duration-300 w-full",
								!checked ? "text-text-primary" : "text-text-secondary",
							)}
						>
							{leftLabel}
						</span>
						<span
							className={cn(
								"flex items-center justify-center text-sm font-semibold transition-colors duration-300 w-full",
								checked ? "text-text-primary" : "text-text-secondary",
							)}
						>
							{rightLabel}
						</span>
					</div>
				</SwitchPrimitives.Root>
			</div>
		);
	},
);

Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch };
