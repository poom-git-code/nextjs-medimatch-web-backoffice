import { cva, VariantProps } from "class-variance-authority";
import { CircleX } from "lucide-react";
import { cn } from "@libs/utils/css";
import { IconCircleX } from "@assets/icons/CircleX";

interface ChipProps {
	value: string;
	label?: string;
	icon?: React.ReactNode;
	onRemove?: (value: string) => void;
	className?: string;
	removable?: boolean;
	onClick?: () => void;
	classNameLabe?: string;
}

const chipVariants = cva("inline-flex items-center justify-center gap-1.5 font-medium", {
	variants: {
		variant: {
			outlineGray: "bg-gray-50 text-gray-600 border-gray-200 border",
			outlinePrimary: "bg-red-50 text-cherry-red-600 border-cherry-red-200 border",
			outlineSuccess: "bg-success-green-50 text-success-green-600 border-success-green-200 border",
			Success: "bg-success-green-background-50 text-text-dark-green rounded-4xl px-3 py-1",
			Error: "bg-error-red-100 text-error-red-800 rounded-4xl px-3 py-1",
			Warning: "bg-warning-yellow-100 text-warning-yellow-800 rounded-4xl px-3 py-1",
			Primary: "bg-text-info-blue text-white border-text-info-blue",
			PrimaryOutline: "bg-white text-text-info-blue border-text-info-blue border",
			Active: "bg-active-yellow-100 text-text-brown border-active-yellow-100",
			Normal: "bg-surface-primary text-slate-700 border-gray-blue-400-alpha rounded-4xl px-3 py-1 ",
			Pending: "bg-gray-300 text-text-black-primary",
			Level: "bg-gray-alpha-10 text-text-black-primary border-gray-alpha-10",
			Verified:
				"bg-success-green-background-50 text-text-dark-green border-success-green-background-50 rounded-[4px]! px-6!",
			Unverified:
				"bg-active-yellow-100 text-text-brown border-active-yellow-100 rounded-[4px]! px-6!",
			primaryBlue:
				"bg-primary-blue-alpha-10 text-primary-dark-blue border-primary-blue-alpha-10 rounded-[4px]! px-6!",
			primarydarkblue: "text-primary-dark-blue border border-primary-active-500 rounded-[4px]!",
			FullTime: "bg-info-blue-light text-white rounded-[30px]! px-[3px]! py-[10px]!",
			PartTime: "bg-aqua-500 text-white rounded-[30px]! px-[3px]! py-[10px]!",
		},
		size: {
			credit_management: "py-[3px]! px-[10px]! text-[12px]!",
			s: "h-6 px-2 py-2 text-xs [&_svg:not([class*='size-'])]:size-4 gap-1 min-w-[24px]",
			m: "h-7 px-2 py-2 text-sm [&_svg:not([class*='size-'])]:size-4 min-w-[28px]",
			xl: "h-9 px-2 py-2 text-base [&_svg:not([class*='size-'])]:size-5 min-w-[36px]",
		},
	},
	defaultVariants: {
		variant: "outlinePrimary",
		size: "s",
	},
});

export const Chip = ({
	value,
	label,
	icon,
	onRemove,
	className,
	removable = true,
	variant,
	size,
	onClick,
	classNameLabe,
}: ChipProps & VariantProps<typeof chipVariants>) => {
	return (
		<div className={cn(chipVariants({ variant, size }), className)} onClick={onClick}>
			{icon}

			<span className={cn("font-medium", classNameLabe)}>{label || value}</span>

			{removable && onRemove && (
				<button
					type="button"
					onClick={(e) => {
						e.stopPropagation();
						onRemove(value);
					}}
					className="rounded-full hover:bg-white/60"
					aria-label={`Remove ${label || value}`}
				>
					{/* <CircleX className="h-3 w-3" /> */}
					<IconCircleX />
				</button>
			)}
		</div>
	);
};
