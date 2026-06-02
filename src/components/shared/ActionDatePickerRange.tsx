"use client";

import * as React from "react";
import { format } from "date-fns";
import { DateRange, DayPicker, getDefaultClassNames } from "react-day-picker";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import "react-day-picker/dist/style.css"; // อย่าลืม Import Style ของปฏิทิน
import { ActionInputDateRange } from "./ActionDateRangeInput";
import { cn } from "@libs/utils/css";
import { ActionButton } from "./ActionButtons";
import { th } from "react-day-picker/locale";

interface ActionDatePickerRangeProps {
	label: string;
	value?: { start: string; end: string }; // รับค่าจาก Form
	onChange: (range: { start: string; end: string }) => void;
	hasError?: boolean;
	errorMessage?: string;
}

export const ActionDatePickerRange = ({
	label,
	value,
	onChange,
	hasError,
	errorMessage,
}: ActionDatePickerRangeProps) => {
	const [open, setOpen] = React.useState(false);
	const defaultClassNames = getDefaultClassNames();

	// แปลง String "DD/MM/YY" กลับเป็น Date Object สำหรับปฏิทิน
	const parseDate = (dateStr?: string) => {
		if (!dateStr) return undefined;
		const [d, m, y] = dateStr.split("/").map(Number);
		return new Date(2000 + y, m - 1, d);
	};

	const selectedRange: DateRange | undefined = {
		from: parseDate(value?.start),
		to: parseDate(value?.end),
	};

	const handleSelect = (range: DateRange | undefined) => {
		// ถ้าไม่มีการเลือกเลย (กดล้างค่า)
		if (!range || !range.from) {
			onChange({ start: "", end: "" });
			return;
		}

		const startStr = format(range.from, "dd/MM/yy");
		const endStr = range.to ? format(range.to, "dd/MM/yy") : "";

		// ส่งค่ากลับไปที่ Form
		onChange({ start: startStr, end: endStr });
	};

	return (
		<PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
			<PopoverPrimitive.Trigger asChild>
				<div className="flex flex-row items-center justify-end">
					<ActionInputDateRange
						className={cn("w-full", open && "border-text-primary")}
						label={label}
						startDate={value?.start}
						endDate={value?.end}
						hasError={hasError}
						errorMessage={errorMessage}
						labelClassName={cn(open && "text-text-primary")}
						handleSelect={handleSelect}
					/>
				</div>
			</PopoverPrimitive.Trigger>

			<PopoverPrimitive.Portal>
				<PopoverPrimitive.Content
					align="start"
					className="z-50 w-auto bg-white p-4 rounded-xl shadow-lg border border-gray-200 animate-in fade-in zoom-in-95"
				>
					<DayPicker
						mode="range"
						defaultMonth={selectedRange.from}
						selected={selectedRange}
						onSelect={handleSelect}
						className="p-0 m-0"
						locale={th}
						classNames={{
							today: `!text-info-blue-primary !font-bold !border-info-blue-primary`,
							selected: `bg-[#E0F2F7]! border-[#E0F2F7]! text-info-blue-primary`,
							range_end: `bg-info-blue-primary! border-info-blue-primary! text-white! rounded-r-[20px]`,
							range_start: `bg-info-blue-primary! border-info-blue-primary! text-white! rounded-l-[20px]`,
							chevron: `${defaultClassNames.chevron} fill-info-blue-primary!`,
						}}
					/>
					<ActionButton variant={"info"} label="OK" size={"m"} onClick={() => setOpen(false)} />
				</PopoverPrimitive.Content>
			</PopoverPrimitive.Portal>
		</PopoverPrimitive.Root>
	);
};
