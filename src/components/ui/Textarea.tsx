import * as React from "react";
import { cn } from "@libs/utils/css";
import { InputLabel } from "./InputLabel";
import { InlineError } from "./InlineError";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
	label?: string;
	hasError?: boolean;
	required?: boolean;
	limit?: number;
	errorMessage?: string;
	shouldFloatDefail?: boolean;
	iconError?: React.ReactNode;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
	(
		{
			className,
			label,
			hasError,
			required,
			limit,
			errorMessage,
			shouldFloatDefail,
			iconError,
			...props
		},
		ref,
	) => {
		const [isFocused, setIsFocused] = React.useState(false);
		const hasValue = Boolean(props.value && String(props.value).length > 0);
		const shouldFloat = isFocused || hasValue || shouldFloatDefail;
		return (
			<div className="relative w-full">
				<div className="relative w-full">
					<InputLabel
						label={label}
						id={props.id}
						shouldFloat={shouldFloat}
						isFocused={isFocused}
						hasError={hasError}
						required={required}
					/>
					<textarea
						data-slot="textarea"
						onFocus={() => setIsFocused(true)}
						onBlur={() => setIsFocused(false)}
						className={cn(
							"flex min-h-[80px] w-full rounded-md border bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-500",
							"focus:outline-none focus:ring-2 focus:ring-cherry-red-600/50 focus:border-cherry-red-600",
							"disabled:cursor-not-allowed disabled:opacity-50",
							"resize-none",
							hasError
								? "border-red-500 focus:border-red-500 focus:ring-red-500/50"
								: "border-gray-200",
							className,
						)}
						ref={ref}
						{...props}
						placeholder={shouldFloat ? props.placeholder : ""}
					/>
					<div className="text-right text-xs text-text-tertiary absolute bottom-2 right-2">
						{props.value?.toString().length}
						{limit && `/ ${limit}`}
					</div>
				</div>

				{!!hasError && <InlineError errorMessage={errorMessage} icon={iconError} />}
			</div>
		);
	},
);
Textarea.displayName = "Textarea";

export { Textarea };
