"use client";

import * as React from "react";
import { Input } from "@components/ui/Input";
import { cn } from "@libs/utils/css";
import { IconCalendarFigma } from "@assets/icons/IconCalendar";
import { DateRange } from "react-day-picker";
import { XIcon } from "lucide-react";

interface ActionInputDateRangeProps extends Omit<
	React.ComponentProps<typeof Input>,
	"value" | "onChange"
> {
	label: string;
	startDate?: string;
	endDate?: string;
	onRangeChange?: (start: string, end: string) => void;
	handleSelect?: (range: DateRange | undefined) => void;
	containerClassName?: string;
	labelClassName?: string;
}

const ActionInputDateRange = React.forwardRef<HTMLInputElement, ActionInputDateRangeProps>(
	(
		{
			label,
			className,
			containerClassName,
			startDate,
			endDate,
			onRangeChange,
			handleSelect,
			labelClassName,
			...props
		},
		ref,
	) => {
		const [isFocused, setIsFocused] = React.useState(false);
		const [isHovered, setIsHovered] = React.useState(false);

		// ฟอร์แมตการแสดงผล "DD/MM/YY - DD/MM/YY"
		const displayValue = React.useMemo(() => {
			if (!startDate && !endDate) return "";
			return `${startDate || "DD/MM/YY"} - ${endDate || "DD/MM/YY"}`;
		}, [startDate, endDate]);

		return (
			<div
				className={cn("group relative w-full pt-2 cursor-pointer", containerClassName)}
				onMouseEnter={() => setIsHovered(true)}
				onMouseLeave={() => setIsHovered(false)}
			>
				<Input
					ref={ref}
					type="text"
					label={label}
					readOnly // ป้องกันการพิมพ์เองเพื่อให้เปิด Picker แทน
					value={displayValue}
					placeholder="DD/MM/YY - DD/MM/YY"
					shouldFloatDefail={true}
					labelClassName={cn("font-normal font-[400]!", labelClassName)}
					className={cn(
						"rounded-sm border-gray-300 focus:border-text-primary h-11 focus:ring-0 cursor-pointer hover:border-text-primary",
						"pr-10 text-[#2D3748] uppercase",
						// ซ่อนไอคอนปฏิทินเดิมของเบราว์เซอร์
						"[&::-webkit-calendar-picker-indicator]:hidden",
						`${props.hasError && "focus:ring-text-primary/30! focus:border-red-500! border-red-500!"}`,
						className,
					)}
					onFocus={() => setIsFocused(true)}
					onBlur={() => setIsFocused(false)}
					{...props}
				/>

				{startDate && endDate && (
					<div className="absolute right-12 top-7 -translate-y-1/2 transition-colors ">
						<button
							onClick={(e) => {
								e.stopPropagation();
								handleSelect?.({ from: undefined, to: undefined });
							}}
							className="hover:bg-gray-100 rounded-full w-5 h-5 flex justify-center items-center"
						>
							<XIcon className="h-3 w-3 text-gray-400" />
						</button>
					</div>
				)}

				{/* ไอคอนปฏิทินตำแหน่งขวาสุด */}
				<div
					className={cn(
						"absolute right-3 top-7 -translate-y-1/2 text-[#535A61] transition-colors",
						isFocused && "text-text-primary",
					)}
				>
					<IconCalendarFigma
						className={cn("size-6 opacity-80")}
						// เปลี่ยนสีไอคอนตามสถานะ Error/Focus/Hover
						color={props.hasError ? "#fb2c36" : isFocused || isHovered ? "#0481A8" : "#6B747E"}
					/>
				</div>
			</div>
		);
	},
);

ActionInputDateRange.displayName = "ActionInputDateRange";

export { ActionInputDateRange };
