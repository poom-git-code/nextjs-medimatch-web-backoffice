// components/shared/form-textarea.tsx
"use client";

import * as React from "react";
import { cn } from "@libs/utils/css";
import { Textarea } from "@components/ui/Textarea";

interface TextInputAreaProps extends React.ComponentProps<typeof Textarea> {
	label: string;
	contariner?: string;
}

const ActionInputArea = React.forwardRef<HTMLTextAreaElement, TextInputAreaProps>(
	({ label, className, contariner, ...props }, ref) => {
		return (
			<div className={cn("group relative w-full pt-2", contariner)}>
				<Textarea
					ref={ref}
					label={label}
					className={cn(
						"rounded-sm border-gray-300! focus:border-[#0481A8]! focus:ring-0",
						`${props.hasError && "focus:ring-text-primary/30! focus:border-red-500! border-red-500!"}`,
						"min-h-30", // กำหนดความสูงเริ่มต้นสำหรับ Textarea
						className,
					)}
					shouldFloatDefail={true}
					iconError={null}
					{...props}
				/>
			</div>
		);
	},
);

ActionInputArea.displayName = "ActionInputArea";

export { ActionInputArea };
