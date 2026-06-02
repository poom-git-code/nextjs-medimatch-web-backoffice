"use client";

import * as React from "react";
import { Input } from "@components/ui/Input";
import { cn } from "@libs/utils/css";
import { IconCalendarFigma } from "@assets/icons/IconCalendar";

interface ActionDateInputProps extends React.ComponentProps<typeof Input> {
	label: string;
	contariner?: string;
}

const ActionInputDate = React.forwardRef<HTMLInputElement, ActionDateInputProps>(
	({ label, className, contariner, ...props }, ref) => {
		const inputRef = React.useRef<HTMLInputElement>(null);
		const [onFocus, setOnFocus] = React.useState(false);
		const [hover, setHover] = React.useState(false);

		// รวม refs เพื่อให้เรียกใช้จากภายนอกได้
		React.useImperativeHandle(ref, () => inputRef.current!);

		const handleIconClick = (e: React.MouseEvent | React.KeyboardEvent) => {
			e.preventDefault();
			if (inputRef.current) {
				try {
					// เปิด Native Date Picker
					inputRef.current.showPicker();
					inputRef.current.focus();
				} catch (error) {
					inputRef.current.focus();
					console.log("error: ", error);
				}
			}
		};

		return (
			<div
				className={cn("group relative w-full pt-2 cursor-pointer", contariner)}
				onClick={handleIconClick}
			>
				<Input
					ref={inputRef}
					type="date"
					label={label}
					placeholder="Date"
					inputMode="none"
					shouldFloatDefail={true}
					labelClassName="font-normal font-[400]!"
					className={cn(
						"rounded-sm border-gray-300 focus:border-text-primary focus:ring-0 cursor-pointer hover:border-text-primary",
						"pr-10 text-[#2D3748] uppercase",
						// ซ่อนไอคอนปฏิทินเดิมของเบราว์เซอร์
						"[&::-webkit-calendar-picker-indicator]:hidden",
						`${props.hasError && "focus:ring-text-primary/30! focus:border-red-500! border-red-500!"}`,
						className,
					)}
					onKeyDown={(e) => e.preventDefault()}
					onFocus={() => setOnFocus(true)}
					onBlur={() => setOnFocus(false)}
					onMouseEnter={() => setHover(true)}
					onMouseLeave={() => setHover(false)}
					iconError={null}
					{...props}
				/>

				{/* ไอคอนปฏิทิน */}
				<div
					className={cn(
						"absolute right-3 text-[#535A61] transition-colors",
						contariner?.includes("pt-0") ? "top-1/2 -translate-y-1/2" : "top-4.5",
						onFocus && "text-text-primary",
					)}
					onMouseEnter={() => setHover(true)}
					onMouseLeave={() => setHover(false)}
				>
					<IconCalendarFigma
						className={cn("size-6 opacity-80")}
						color={!props.hasError ? onFocus || hover ? "#0481A8" : "#6B747E" : "#fb2c36"}
					/>
				</div>
			</div>
		);
	},
);

ActionInputDate.displayName = "ActionInputDate";

export { ActionInputDate };
