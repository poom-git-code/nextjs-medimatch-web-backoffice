"use client";

import * as React from "react";
import { Check, ChevronDown, Loader2 } from "lucide-react";
import { InputLabel } from "@components/ui/InputLabel";
import { cn } from "@libs/utils/css";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { ActionChip } from "./ActionChip";
import { InlineError } from "@components/ui/InlineError";

interface Option {
	label: string;
	value: string;
}

interface ActionSelectMultiProps {
	label: string;
	options: Option[];
	selectedValues: string[];
	onValueChange: (values: string[]) => void;
	placeholder?: string;
	required?: boolean;
	hasError?: boolean;
	className?: string;
	contariner?: string;
	errorMessage?: string;
	iconError?: React.ReactNode;
	isLoading?: boolean;
	disabled?: boolean;
}

const ActionSelectMulti = ({
	label,
	options,
	selectedValues,
	onValueChange,
	placeholder = "Please Select",
	required,
	hasError,
	className,
	contariner,
	errorMessage,
	iconError = null,
	isLoading = false,
	disabled = false,
}: ActionSelectMultiProps) => {
	const [open, setOpen] = React.useState(false);

	const handleUnselect = (value: string) => {
		onValueChange(selectedValues.filter((v) => v !== value));
	};

	const handleSelect = (value: string) => {
		if (selectedValues.includes(value)) {
			handleUnselect(value);
		} else {
			onValueChange([...selectedValues, value]);
		}
	};

	return (
		<div className={cn("relative w-full pt-2", contariner)}>
			<InputLabel
				label={label}
				shouldFloat={true}
				isFocused={open}
				hasError={hasError}
				required={required}
				labelClassName={cn(
					"font-normal text-[12px] text-[#535A61] absolute! top-[1px]! bg-white",
					hasError && "text-red-500!",
					open && "text-text-primary!",
				)}
			/>

			<PopoverPrimitive.Root open={disabled ? false : open} onOpenChange={disabled ? undefined : setOpen}>
				<PopoverPrimitive.Trigger asChild>
					<div>
						<div
							className={cn(
								"flex min-h-11 w-full items-center justify-between rounded-sm border border-[#0000003B] bg-white px-3 py-1.5 transition-all cursor-pointer pt-3! hover:border-[#0481A8]!",
								open ? "border-[#0481A8]! ring-1 ring-[#0481A8]/30!" : "border-[#0000003B]",
								hasError && "border-red-500! hover:border-red-500!",
								disabled && "cursor-not-allowed opacity-50 hover:border-[#0000003B]!",
								className,
							)}
						>
							<div className="flex flex-wrap gap-2">
								{selectedValues.length > 0 ? (
									selectedValues.map((val, index) => {
										const option = options.find((o) => o.value === val);
										return (
											<ActionChip
												key={index}
												value={val}
												label={option?.label}
												variant="Primary"
												removable
												onRemove={() => handleUnselect(val)}
												className="h-7"
											/>
										);
									})
								) : (
									<span className="text-text-tertiary text-sm">{placeholder}</span>
								)}
							</div>
							<ChevronDown
								className={cn("h-4 w-4 opacity-50 transition-transform", open && "rotate-180")}
							/>
						</div>

						{/* {errorMessage && <span className="text-[12px] text-error-red-600 font-medium">{errorMessage}</span>} */}
						{!!hasError && <InlineError errorMessage={errorMessage} icon={iconError} />}
					</div>
				</PopoverPrimitive.Trigger>

				<PopoverPrimitive.Portal>
					<PopoverPrimitive.Content
						align="start"
						className="z-50 min-w-(--radix-popover-trigger-width) overflow-hidden rounded-md border bg-white shadow-md animate-in fade-in-0 zoom-in-95 mt-1"
					>
						<div className="max-h-60 overflow-y-auto p-1">
							{isLoading ? (
								<div className="flex items-center justify-center py-4 text-text-tertiary">
									<Loader2 className="h-4 w-4 animate-spin" />
								</div>
							) : options.length === 0 ? (
								<div className="py-4 text-center text-sm text-text-tertiary">No options</div>
							) : options.map((option) => (
								<div
									key={option.value}
									onClick={() => handleSelect(option.value)}
									className={cn(
										"relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-gray-100",
										selectedValues.includes(option.value) &&
											"bg-gray-50 text-[#0481A8] font-semibold",
									)}
								>
									{selectedValues.includes(option.value) && (
										<Check className="absolute left-2 h-4 w-4" />
									)}
									{option.label}
								</div>
							))}
						</div>
					</PopoverPrimitive.Content>
				</PopoverPrimitive.Portal>
			</PopoverPrimitive.Root>
		</div>
	);
};

ActionSelectMulti.dispayName = "ActionSelectMulti";

export { ActionSelectMulti };
export type { ActionSelectMultiProps };
