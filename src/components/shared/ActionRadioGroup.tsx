"use client";

import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { cn } from "@libs/utils/css";
import { RadioItem } from "@components/ui/RadioGroup";

export interface RadioOptionComplex {
	id: string;
	label: string;
	value: string;
	content?: React.ReactNode; // สำหรับใส่ Input ต่างๆ ด้านล่าง Label
}

interface ActionRadioComplexProps {
	title?: string;
	options: RadioOptionComplex[];
	value: string;
	onValueChange: (value: string) => void;
	className?: string;
	classNameRadioGroupPrimitive?: string;
}

export const ActionRadioComplex = ({
	title,
	options,
	value,
	onValueChange,
	className,
	classNameRadioGroupPrimitive,
}: ActionRadioComplexProps) => {
	return (
		<div className={cn("space-y-4", className)}>
			{title && <h3 className="text-sm font-bold text-[#2D3748] mb-2">{title}</h3>}

			<RadioGroupPrimitive.Root
				value={value}
				onValueChange={onValueChange}
				className={cn("flex flex-col gap-6", classNameRadioGroupPrimitive)}
			>
				{options.map((option) => (
					<div key={option.value} className="flex flex-col gap-3">
						<div className="flex items-center gap-3">
							<RadioItem value={option.value} id={option.id} />
							<label
								htmlFor={option.id}
								className="text-sm font-medium text-[#2D3748] cursor-pointer"
							>
								{option.label}
							</label>
						</div>

						{/* ส่วนเนื้อหาเสริม (Input) จะแสดงเฉพาะเมื่อข้อนั้นถูกเลือก หรือแสดงค้างไว้ตามดีไซน์ */}
						{option.content && (
							<div
								className={cn(
									"ml-8 transition-all duration-300",
									// สามารถปรับให้จางลงถ้าไม่ได้เลือกข้อนี้
									value !== option.value ? "opacity-50 pointer-events-none" : "opacity-100",
								)}
							>
								{option.content}
							</div>
						)}
					</div>
				))}
			</RadioGroupPrimitive.Root>
		</div>
	);
};
