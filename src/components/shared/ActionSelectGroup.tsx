"use client";

import * as React from "react";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@components/ui/Select";
import { cn } from "@libs/utils/css";
import { InputLabel } from "@components/ui/InputLabel";

interface GroupOption {
	groupName: string;
	items: { label: string; value: string }[];
}

interface ActionSelectGroupProps {
	label: string;
	placeholder?: string;
	data: GroupOption[]; // รับข้อมูลแบบแบ่งกลุ่ม
	value?: string;
	onValueChange?: (value: string) => void;
	required?: boolean;
	hasError?: boolean;
	className?: string;
	contariner?: string;
}

const ActionSelectGroup = ({
	label,
	placeholder = "Please Select",
	data,
	value,
	onValueChange,
	required,
	hasError,
	className,
	contariner,
}: ActionSelectGroupProps) => {
	const [isOpen, setIsOpen] = React.useState(false);

	return (
		<div className={cn("relative w-full pt-2", contariner)}>
			<InputLabel
				label={label}
				shouldFloat={true}
				isFocused={isOpen}
				hasError={hasError}
				required={required}
				labelClassName={cn(
					"font-normal font-[400]! text-[12px] bg-white text-[#535A61] absolute! top-[1px]!",
					hasError && "text-red-500!",
					isOpen && "text-text-primary!",
				)}
			/>
			<Select value={value} onValueChange={onValueChange} onOpenChange={setIsOpen}>
				<SelectTrigger
					className={cn(
						"h-11 w-full focus:ring-[#0000003B]/30! focus:border-[#0000003B]! border-[#0000003B] rounded-sm cursor-pointer!",
						isOpen ? "border-text-primary! ring-1 ring-text-primary/30!" : "border-[#0000003B]",
						hasError && "border-red-500!",
						className,
					)}
				>
					<SelectValue placeholder={<span className="text-text-tertiary">{placeholder}</span>} />
				</SelectTrigger>
				<SelectContent>
					{data.map((group, index) => (
						<React.Fragment key={group.groupName}>
							<SelectGroup>
								{/* ชื่อหัวข้อกลุ่ม */}
								<SelectLabel className="text-text-primary font-bold px-2 py-1.5 text-xs uppercase tracking-wider">
									{group.groupName}
								</SelectLabel>
								{group.items.map((item) => (
									<SelectItem key={item.value} value={item.value}>
										{item.label}
									</SelectItem>
								))}
							</SelectGroup>
							{/* ใส่เส้นคั่นระหว่างกลุ่ม ยกเว้นกลุ่มสุดท้าย */}
							{index < data.length - 1 && <div className="h-px bg-gray-100 my-1" />}
						</React.Fragment>
					))}
				</SelectContent>
			</Select>
		</div>
	);
};

ActionSelectGroup.displayName = "ActionSelectGroup";

export { ActionSelectGroup };
