import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { cn } from "@libs/utils/css";

interface ActionRadioItemProps extends React.ComponentPropsWithoutRef<
	typeof RadioGroupPrimitive.Item
> {
	label: string;
	icon?: React.ReactNode;
	isSelected?: boolean;
}

export const ActionRadioItem = React.forwardRef<
	React.ElementRef<typeof RadioGroupPrimitive.Item>,
	ActionRadioItemProps
>(({ className, label, icon, isSelected, value, disabled, ...props }, ref) => {
	return (
		<RadioGroupPrimitive.Item
			ref={ref}
			value={value}
			disabled={disabled}
			className={cn(
				// Base Style: รองรับทุกขนาดหน้าจอด้วย flex-1 และ h-12
				"group flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-all flex-1 min-w-35 sm:min-w-45",
				// สีเมื่อไม่ได้ถูก Select
				"bg-surface-primary border border-surface-primary",
				// สีเมื่อถูก Select
				"data-[state=checked]:bg-gray-blue-50 border data-[state=checked]:border-gray-blue-50",
				// Cursor — pointer ปกติ, not-allowed เมื่อ disabled
				disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
				className,
			)}
			{...props}
		>
			<div className="flex items-center gap-2.5 overflow-hidden">
				{/* สีไอคอน */}
				<span className={cn("shrink-0", isSelected ? "text-primary-active-500" : "text-gray-700")}>
					{icon}
				</span>

				<div className="flex items-center gap-2 overflow-hidden">
					{/* สีและสไตล์ Text: Weight 400, Size 14px */}
					<span
						className={cn(
							"text-[14px] font-medium truncate",
							isSelected ? "text-primary-blue" : "text-text-black-primary",
						)}
					>
						{label}
					</span>

					{/* Coming Soon badge เมื่อ disabled */}
					{disabled && (
						<span className="shrink-0 text-[11px] font-medium px-1.5 py-0.5 rounded-full bg-gray-100 text-text-dark-blue-gray">
							Coming Soon
						</span>
					)}
				</div>
			</div>

			{/* ส่วน Radio Circle: ปรับให้ตรงตามสเปกสีที่ระบุ */}
			<div
				className={cn(
					"h-5 w-5 rounded-full border flex items-center justify-center shrink-0 transition-all",
					isSelected
						? "bg-white border-primary-active-500 border-[1.5px]"
						: "bg-nuetral-light-50 border-gray-blue-200 border-[1.5px]",
				)}
			>
				{/* Indicator ภายในวงกลมเมื่อถูกเลือก */}
				<RadioGroupPrimitive.Indicator className="flex items-center justify-center h-full w-full relative">
					<div className="h-2.5 w-2.5 rounded-full bg-primary-active-500" />
				</RadioGroupPrimitive.Indicator>
			</div>
		</RadioGroupPrimitive.Item>
	);
});
