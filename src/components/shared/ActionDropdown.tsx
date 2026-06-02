import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@components/ui/Select";
import { cn } from "@libs/utils/css";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { XIcon } from "lucide-react";
import React from "react";

interface DropdownItem {
	label: string;
	value: string;
	icon?: React.ReactNode;
	variant?: "default" | "destructive";
}

export interface ActionDropdownProps {
	title: string;
	items: DropdownItem[];
	onSelect?: (value: string) => void;
	className?: string;
	contariner?: string;
	suffixIcon?: React.ReactNode;
}

const ActionDropdown = ({
	title,
	items,
	onSelect,
	className,
	contariner,
	suffixIcon = <ArrowDropDownIcon className="h-5 w-5 text-action-active-560" />,
}: ActionDropdownProps) => {
	const [isOpen, setIsOpen] = React.useState(false);

	return (
		<div className={cn("relative pt-2", contariner)}>
			<Select onValueChange={onSelect} onOpenChange={setIsOpen}>
				<SelectTrigger
					className={cn(
						"h-10 w-fit gap-4 focus:ring-action-disabled-560/30! focus:border-action-disabled-560! border-action-disabled-560 rounded-sm cursor-pointer! transition-all",
						isOpen
							? "border-text-primary! ring-1 ring-text-primary/30!"
							: "border-action-disabled-560",
						className,
					)}
					icon={suffixIcon}
				>
					{/* ใช้ title เป็นตัวแสดงผลแทนค่าที่เลือก */}
					<span className="font-semibold text-sm">{title}</span>
				</SelectTrigger>
				<SelectContent align="end" className="min-w-40">
					{items.map((item) => (
						<SelectItem
							key={item.value}
							value={item.value}
							className={cn(
								"cursor-pointer",
								item.variant === "destructive" && "text-red-600 focus:bg-red-50 focus:text-red-600",
							)}
						>
							<div className="flex items-center gap-2">
								{item.icon}
								{item.label}
							</div>
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		</div>
	);
};

export interface ActionDropdownCustomProps {
	title: string;
	label?: string;
	items: DropdownItem[];
	onSelect?: (value: string) => void;
	className?: string;
	container?: string;
	suffixIcon?: React.ReactNode;
	value?: string;
}

const ActionDropdownCustom = ({
	title,
	label,
	items,
	onSelect,
	className,
	container,
	suffixIcon = <ArrowDropDownIcon />,
	value,
}: ActionDropdownCustomProps) => {
	const [isOpen, setIsOpen] = React.useState(false);

	return (
		/* เพิ่ม relative และระยะด้านบนเพื่อให้ Label มีที่วาง */
		<div className={cn("relative pt-2 w-full", container)}>
			{/* Floating Label (ถ้ามีส่งมา) */}
			{label && (
				<label className="absolute left-3 -top-1 z-10 bg-white px-1 text-[12px] font-semibold text-text-black-alpha-60">
					{label}
				</label>
			)}

			<Select onValueChange={onSelect} onOpenChange={setIsOpen} value={value}>
				{value && !isOpen && (
					<div className="absolute right-7 h-10 w-10 flex justify-center items-center">
						<button
							onClick={(e) => {
								e.stopPropagation();
								onSelect?.("");
							}}
							className="hover:bg-gray-100 rounded-full w-5 h-5 flex justify-center items-center"
						>
							<XIcon className="h-3 w-3 text-gray-400" />
						</button>
					</div>
				)}
				<SelectTrigger
					icon={suffixIcon} // ส่งไอคอนไปที่ Select.tsx
					className={cn(
						"h-10 w-full gap-4 border-gray-300 rounded-sm cursor-pointer! transition-al",
						"hover:border-black focus:ring-0",
						isOpen ? "border-text-primary ring-1 ring-text-primary" : "border-gray-300",
						className,
					)}
				>
					{/* แสดงชื่อรายการที่เลือก หรือ Title */}
					<SelectValue placeholder={<span className="text-gray-400">{title}</span>} />
				</SelectTrigger>

				<SelectContent align="end" className="min-w-(--radix-select-trigger-width) z-1300">
					{items.map((item) => (
						<SelectItem
							key={item.value}
							value={item.value}
							className={cn(
								"cursor-pointer py-3",
								item.variant === "destructive" && "text-red-600 focus:bg-red-50",
							)}
						>
							<div className="flex items-center gap-2">
								{item.icon}
								{item.label}
							</div>
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		</div>
	);
};

export { ActionDropdown, ActionDropdownCustom };
