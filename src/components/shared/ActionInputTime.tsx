"use client";

import * as React from "react";
import { Clock } from "lucide-react";
import { Input } from "@components/ui/Input";
import { cn } from "@libs/utils/css";

interface ActionTimeInputProps extends React.ComponentProps<typeof Input> {
	label: string;
	contariner?: string;
}

const ActionInputTime = React.forwardRef<HTMLInputElement, ActionTimeInputProps>(
	({ label, className, contariner, ...props }, ref) => {
		// ใช้ useRef เพื่ออ้างอิงถึง input element สำหรับสั่งเปิด picker
		const inputRef = React.useRef<HTMLInputElement>(null);

		// รวม refs ระหว่าง ref ที่ส่งมาจากด้านนอกกับ inputRef ภายใน
		React.useImperativeHandle(ref, () => inputRef.current!);

		const handleIconClick = () => {
			// สั่งเปิด native time picker เมื่อคลิกที่ไอคอน
			if (inputRef.current) {
				try {
					// สำหรับเบราว์เซอร์สมัยใหม่
					inputRef.current.showPicker();
				} catch (error) {
					// Fallback สำหรับเบราว์เซอร์เก่า
					inputRef.current.focus();
					console.log("error: ", error);
				}
			}
		};

		return (
			<div className={cn("group relative w-full pt-2", contariner)}>
				<Input
					ref={inputRef}
					type="time"
					label={label}
					shouldFloatDefail={true}
					labelClassName="font-normal font-[400]!"
					className={cn(
						"rounded-sm border-gray-300 focus:border-text-primary focus:ring-0 cursor-pointer! hover:border-text-primary!",
						"pr-10 text-[#2D3748] uppercase", // เว้นที่ให้ไอคอนด้านขวา
						// ซ่อนไอคอนนาฬิกาพื้นฐานของเบราว์เซอร์ (Chrome/Safari)
						"[&::-webkit-calendar-picker-indicator]:hidden",
						`${props.hasError && "focus:ring-text-primary/30! focus:border-red-500! border-red-500! hover:border-red-500!"}`,
						`${props.readOnly && "cursor-default! hover:border-gray-300! focus:border-gray-300! border-gray-300!"}`,
						className,
					)}
					iconError={null}
					{...props}
				/>

				{/* ไอคอนนาฬิกา */}
				<button
					type="button"
					onClick={handleIconClick}
					className={cn(
						"absolute right-3 top-4.5 text-[#535A61] hover:text-text-primary transition-colors cursor-pointer!",
						props.hasError && "text-red-500! hover:text-red-500!",
						props.readOnly && "cursor-default! hover:text-[#535A61]!"
					)}
				>
					<Clock className="size-6 opacity-80" strokeWidth={1.5} />
				</button>
			</div>
		);
	},
);

ActionInputTime.displayName = "ActionInputTime";

export { ActionInputTime };
