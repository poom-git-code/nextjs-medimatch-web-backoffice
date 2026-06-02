import { cn } from "@libs/utils/css";

interface InputLabelProps {
	label?: string;
	id?: string;
	shouldFloat?: boolean;
	isFocused?: boolean;
	hasError?: boolean;
	required?: boolean;
	labelClassName?: string;
	hidden?: boolean;
	hasIcon?: boolean;
	readonly?: boolean;
}

export const InputLabel = ({
	label,
	id,
	shouldFloat,
	isFocused,
	hasError,
	hidden,
	required,
	hasIcon,
	labelClassName,
	readonly
}: InputLabelProps) => {
	if (!label) return null;
	return (
		<label
			hidden={hidden}
			htmlFor={id}
			className={cn(
				"absolute left-3.5 transition-all duration-200 ease-in-out pointer-events-none truncate",
				"text-black font-bold",
				shouldFloat
					? "-top-2 left-2 text-xs px-1.5 z-10 text-[#535A61]"
					: "top-2.75 left-3 text-sm text-gray-400 font-normal",
				!shouldFloat && hasIcon ? "left-10" : "",
				isFocused && !hasError ? "text-[#0481A8]" : "",
				hasError ? "text-red-500" : "",
				readonly && "text-[#535A61]",
				labelClassName
			)}
		>
			<div className="bg-white h-1.25 -z-10 absolute top-[6px] -left-0.5 -right-0.5"></div>
			{label}
			{required && <span className="ml-1 text-red-500 font-bold">*</span>}
		</label>
	);
};

export const InputInRowLabel = ({
	label,
	id,
	hasError,
	hidden,
	required,
	children,
	className,
	labelClassName,
	width,
}: Omit<InputLabelProps, "shouldFloat" | "isFocused"> & {
	children: React.ReactNode;
	className?: string;
	labelClassName?: string;
	width?: string;
}) => {
	return (
		<div className={cn("flex items-center gap-2", className)}>
			<label
				hidden={hidden}
				htmlFor={id}
				className={cn(
					"transition-all hidden md:block duration-200 ease-in-out pointer-events-none",
					"text-text-secondary font-semibold",
					"text-sm bg-white z-10",
					hasError ? "text-red-500" : "",
					labelClassName,
				)}
				style={{
					width: width || "max-content",
				}}
			>
				{label}
				{required && <span className="ml-1">*</span>}
			</label>
			<div className="flex-1">{children}</div>
		</div>
	);
};
