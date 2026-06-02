"use client";

import * as React from "react";
import { cn } from "@libs/utils/css";
import { Input } from "@components/ui/Input";

interface TextInputProps extends React.ComponentProps<typeof Input> {
	label: string;
	contariner?: string;
}

const ActionInput = React.forwardRef<HTMLInputElement, TextInputProps>(
	({ label, className, contariner, ...props }, ref) => {
		return (
			<div className={cn("group relative w-full pt-2", contariner)}>
				<Input
					ref={ref}
					label={label}
					className={cn(
						"rounded-sm focus:ring-0",
						`${!props.hasError && "focus:ring-text-primary/30! focus:border-text-primary! border-action-disabled-560"}`,
						className,
					)}
					shouldFloatDefail={true}
					labelClassName="font-normal font-[400]!"
					{...props}
				/>
			</div>
		);
	},
);

ActionInput.displayName = "ActionInput";

export { ActionInput };
