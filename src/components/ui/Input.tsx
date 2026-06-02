import * as React from "react";
import { cn } from "@libs/utils/css";
import { InputLabel } from "./InputLabel";
import { Eye, EyeOff } from "lucide-react";
import { InlineError } from "./InlineError";

function Input({
	className,
	type,
	label,
	hasError,
	errorMessage,
	required,
	hideLabel,
	shouldFloatDefail,
	labelClassName,
	onFocus,
	onBlur,
	suffixIcon,
	iconError,
	...props
}: React.ComponentProps<"input"> & {
	label?: string;
	hasError?: boolean;
	required?: boolean;
	errorMessage?: string;
	hideLabel?: boolean;
	shouldFloatDefail?: boolean;
	labelClassName?: string;
	suffixIcon?: React.ReactNode;
	iconError?: React.ReactNode;
}) {
	const [isFocused, setIsFocused] = React.useState(false);
	const [showPassword, setShowPassword] = React.useState(false);
	const hasValue = Boolean(String(props.value).length > 0);
	const shouldFloat = isFocused || hasValue || shouldFloatDefail;

	const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
		setIsFocused(true);
		if (onFocus) onFocus(e);
	};

	const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
		setIsFocused(false);
		if (onBlur) onBlur(e);
	};

	return (
		<div className="relative w-full">
			<InputLabel
				hidden={hideLabel}
				label={label}
				id={props.id}
				shouldFloat={shouldFloat}
				isFocused={isFocused}
				hasError={hasError}
				required={required}
				labelClassName={labelClassName}
				readonly={props.readOnly}
			/>
			<input
				type={showPassword ? "text" : type}
				data-slot="input"
				autoCapitalize="off"
				autoComplete="new-password"
				onFocus={handleFocus}
				onBlur={handleBlur}
				className={cn(
					"flex h-11 w-full border-[1.25px] bg-white px-3 py-2 text-sm transition-colors font-medium",
					"focus:outline-none focus:ring-1 focus:ring-inset focus:ring-black/30 focus:border-black",
					"disabled:cursor-not-allowed disabled:bg-gray-50",
					"file:border-0 file:bg-transparent file:text-sm file:font-medium",
					hasError
						? "border-cherry-red-600 focus:border-cherry-red-600 focus:ring-cherry-red-600/50"
						: "border-gray-500",
					suffixIcon && "pr-10",
					className,
				)}
				{...props}
				placeholder={shouldFloat ? props.placeholder : ""}
				autoFocus={false}
				required={false}
				value={props.value === null ? "" : props.value}
			/>
			{suffixIcon && (
				<div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
					{suffixIcon}
				</div>
			)}
			{type === "password" && (
				<button
					type="button"
					onClick={() => setShowPassword(!showPassword)}
					className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 cursor-pointer"
					aria-label={showPassword ? "Hide password" : "Show password"}
				>
					{!showPassword ? (
						<EyeOff className={cn("h-5 w-5 text-info-blue-primary", hasError && "text-cherry-red-600!")} strokeWidth={2} />
					) : (
						<Eye className={cn("h-5 w-5 text-info-blue-primary", hasError && "text-cherry-red-600!")} strokeWidth={2} />
					)}
				</button>
			)}
			{!!hasError && <InlineError errorMessage={errorMessage} icon={iconError} />}
		</div>
	);
}

export { Input };
