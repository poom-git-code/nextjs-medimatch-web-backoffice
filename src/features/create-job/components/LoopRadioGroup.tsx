"use client";

import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { cn } from "@libs/utils/css";
import { RadioItem } from "@components/ui/RadioGroup";

export interface RadioLoopOptionComplex {
	id: string;
	label: string | React.ReactNode;
	labelText?: string;
	description?: string;
	value: string;
	content?: React.ReactNode; // สำหรับใส่ Input ต่างๆ ด้านล่าง Label
	disabled?: boolean;
}

interface LoopRadioComplexProps {
	title?: string;
	options: RadioLoopOptionComplex[];
	value: string;
	onValueChange: (value: string) => void;
	className?: string;
}

export const LoopRadioComplex = ({
	title,
	options,
	value,
	onValueChange,
	className,
}: LoopRadioComplexProps) => {
	return (
		<div className={cn("space-y-4 w-full", className)}>
			{title && <h3 className="text-sm font-bold text-[#2D3748] mb-2">{title}</h3>}

			<RadioGroupPrimitive.Root value={value} onValueChange={onValueChange}>
				{/* // 1. ใช้ Grid เพื่อแบ่ง 3 คอลัมน์ที่เท่ากัน และ items-stretch เพื่อให้สูงเท่ากัน */}
				<div className={cn("grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch w-full")}>
					{/* 2. แสดงผลเพียง 3 รายการแรกจาก options */}
					{options.map((option, index) => {
						return (
							<div
								key={option.value}
								className={cn(
									option.disabled ? "cursor-not-allowed" : "cursor-pointer",
									"col-span-1 relative group",
								)}
							>
								{!option.disabled && (
									<label htmlFor={option.id} className="absolute inset-0 z-10 cursor-pointer" />
								)}
								<div
									key={option.value}
									// 3. ใช้ flex-col และ h-full เพื่อให้พื้นหลังคลุมพื้นที่ทั้งหมดของ Grid Cell
									className={cn(
										"flex flex-col gap-3 rounded-lg p-3.5 h-full transition-all border",
										value === option.value
											? "bg-light-blue-50 border-text-primary"
											: "bg-white border-gray-200",
										option.disabled
											? "cursor-not-allowed opacity-60"
											: "cursor-pointer hover:border-text-primary",
									)}
								>
									<div
										className={cn("flex items-center gap-3", option.description && "items-start")}
									>
										<RadioItem
											key={index}
											value={option.value}
											id={option.id}
											checked={value === option.value}
											disabled={option.disabled}
										/>
										<label
											htmlFor={option.id}
											className={cn(
												"text-sm font-medium text-[#2D3748] cursor-pointer flex-1",
												option.disabled ? "cursor-not-allowed!" : "cursor-pointer!",
											)}
										>
											{option.label}
											{option.description && (
												<div className="mt-1">
													<span className="text-[12px] font-normal text-text-gray-blue block leading-tight">
														{option.description}
													</span>
												</div>
											)}
										</label>
									</div>

									{/* 4. ใช้ flex-grow เพื่อให้ content ดันตัวเองลงไปด้านล่าง หรือกินพื้นที่ที่เหลือ */}
									{option.content && (
										<div
											className={cn(
												"ml-8 transition-all duration-300",
												value !== option.value ? "opacity-50 pointer-events-none" : "opacity-100",
											)}
										>
											{option.content}
										</div>
									)}
								</div>
							</div>
						);
					})}
				</div>
			</RadioGroupPrimitive.Root>
		</div>
	);
};
