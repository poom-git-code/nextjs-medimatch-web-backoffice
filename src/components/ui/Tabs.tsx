import { cn } from "@libs/utils/css";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
export interface TabsProps {
	tabName: string;
	isActive: boolean;
	onClick: () => void;
	icon?: React.ReactNode;
	disabled?: boolean;
	tooltipMessage?: string;
	activeColor?: string;
	notActiveColor?: string;
}

export const Tab = ({
	tabName,
	isActive,
	onClick,
	icon,
	disabled,
	tooltipMessage,
	activeColor,
	notActiveColor,
}: TabsProps) => {
	// โครงสร้างปุ่ม Tab
	const TabButton = (
		<button
			type="button"
			disabled={disabled}
			className={cn(
				"-mb-px text-base font-semibold border-b-[2.5px] border-transparent pb-1.5 px-4 flex items-center gap-2 transition-all duration-300 ease-in-out",
				// สถานะปกติ
				"text-text-black-alpha-60 cursor-pointer hover:scale-105 active:scale-95",
				// สถานะ Active
				isActive && "border-text-primary text-text-primary",
				notActiveColor,
				isActive && activeColor && activeColor,
				// สถานะ Disabled (Experiences ที่เป็นสีฟ้าแต่ Tab อื่นเป็นสีเทา)
				disabled && "opacity-50 cursor-not-allowed hover:scale-100 active:scale-100 border-none",
			)}
			onClick={!disabled ? onClick : undefined}
		>
			{icon && (
				<span className={cn("size-5", isActive ? "text-text-primary" : "text-text-black-alpha-60")}>
					{icon}
				</span>
			)}
			<span className="pt-1">{tabName}</span>
		</button>
	);

	// ถ้าไม่มี tooltipMessage ให้แสดงปุ่มปกติ
	if (!tooltipMessage) return TabButton;

	// ถ้ามี tooltipMessage ให้หุ้มด้วย Tooltip Provider
	return (
		<TooltipPrimitive.Provider delayDuration={200}>
			<TooltipPrimitive.Root>
				<TooltipPrimitive.Trigger asChild>
					{/* หุ้ม div เพื่อให้ Tooltip ทำงานได้แม้ปุ่มจะ Disabled */}
					<div className="inline-block">{TabButton}</div>
				</TooltipPrimitive.Trigger>
				<TooltipPrimitive.Portal>
					<TooltipPrimitive.Content
						side="top"
						align="center"
						sideOffset={5}
						className="z-50 overflow-hidden rounded-md bg-black px-3 py-1.5 text-xs text-white animate-in fade-in-0 zoom-in-95"
					>
						{tooltipMessage}
						<TooltipPrimitive.Arrow className="fill-black" />
					</TooltipPrimitive.Content>
				</TooltipPrimitive.Portal>
			</TooltipPrimitive.Root>
		</TooltipPrimitive.Provider>
	);
};

export const TabBar = ({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) => {
	return (
		<div className={cn("flex items-center justify-start border-b border-divider-gray", className)}>
			{children}
		</div>
	);
};
