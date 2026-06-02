"use client";

import * as React from "react";
import { cn } from "@libs/utils/css";
import { Input } from "@components/ui/Input";

interface ActionNumberInputProps extends React.ComponentProps<typeof Input> {
	label: string;
	showOnKeyDownUp?: boolean;
}

export const ActionInputNumber = React.forwardRef<HTMLInputElement, ActionNumberInputProps>(
	({ label, className, showOnKeyDownUp = true, ...props }, ref) => {
		return (
			<div className="group relative w-full">
				<Input
					ref={ref}
					type="number"
					shouldFloatDefail={true}
					placeholder="0"
					label={label}
					labelClassName={cn("font-normal font-[400]!")}
					className={cn(
						"rounded-sm border-gray-300 focus:border-[#0481A8] focus:ring-0",
						!showOnKeyDownUp &&
							"[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
						"text-[#2D3748]", // สีปุ่มตัวเลข
						`${props.hasError && "focus:ring-text-primary/30! focus:border-red-500! border-red-500"}`,
						className,
					)}
					// ป้องกันการใช้ลูกศรขึ้นลงของคีย์บอร์ดแล้วค่าเปลี่ยนเร็วเกินไป (ทางเลือก)
					onKeyDown={(e) => {
						if (e.key === "ArrowUp" || e.key === "ArrowDown") {
							// เพิ่ม logic ส่วนตัวได้ที่นี่
						}
					}}
					onWheel={!showOnKeyDownUp ? (e) => (e.target as HTMLInputElement).blur() : undefined}
					iconError={null}
					{...props}
				/>

				{/* หมายเหตุ: ถ้าต้องการปุ่มที่หน้าตาเหมือนในรูปเป๊ะๆ (กล่องสีเทามีลูกศร) 
                  มักจะนิยมใช้ Library อย่าง 'react-number-format' 
                  หรือทำปุ่ม Custom Overlay ทับด้านขวาครับ
                */}
			</div>
		);
	},
);

ActionInputNumber.displayName = "ActionInputNumber";
