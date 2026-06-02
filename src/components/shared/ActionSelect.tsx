"use client";

import * as React from "react";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@components/ui/Select";
import { cn } from "@libs/utils/css";
import { InputLabel } from "@components/ui/InputLabel";
import { InlineError } from "@components/ui/InlineError";

export interface Option {
	label: string;
	value: string;
	[key: string]: any;
}

interface ActionSelectProps {
	label: string;
	placeholder?: string;
	options: Option[];
	value?: string;
	onValueChange?: (value: string) => void;
	required?: boolean;
	hasError?: boolean;
	className?: string;
	contariner?: string;
	errorMessage?: string;
	iconError?: React.ReactNode;
}

const ActionSelect = ({
	label,
	placeholder = "Please Select",
	options,
	value,
	onValueChange,
	required,
	hasError,
	className,
	contariner,
	errorMessage,
	iconError = null,
}: ActionSelectProps) => {
	const [isOpen, setIsOpen] = React.useState(false);

	return (
		<div className={cn("w-full pt-2", contariner)}>
			<div className="relative w-full overflow-visible">
				<InputLabel
					label={label}
					shouldFloat={true}
					hasError={hasError}
					required={required}
					isFocused={isOpen}
					labelClassName={cn(
						"font-normal font-[400]! text-[12px] bg-white",
						isOpen && "text-text-primary!",
						hasError &&
							"text-red-500! focus:ring-action-disabled-560/30! focus:border-red-500! border-red-500",
					)}
				/>

				<Select value={value} onValueChange={onValueChange} onOpenChange={setIsOpen}>
					<SelectTrigger
						className={cn(
							"h-11 w-full focus:ring-action-disabled-560/30! focus:border-action-disabled-560! border-action-disabled-560 rounded-sm cursor-pointer! hover:border-text-primary!",
							isOpen
								? "border-text-primary! ring-1 ring-text-primary/30!"
								: "border-action-disabled-560",
							hasError && "border-red-500! hover:border-red-500! ring-red-500/30!",
							className,
						)}
					>
						<SelectValue
							className="items-start!"
							placeholder={<span className="text-text-tertiary">{placeholder}</span>}
						/>
					</SelectTrigger>
					<SelectContent>
						{options.map((opt) => (
							<SelectItem key={opt.value} value={opt.value}>
								{opt.label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>

				{/* {errorMessage && <span className="text-[12px] text-error-red-600 font-medium">{errorMessage}</span>} */}
				{!!hasError && <InlineError errorMessage={errorMessage} icon={iconError} />}
			</div>
		</div>
	);
};
ActionSelect.displayName = "ActionSelect";

export { ActionSelect };
