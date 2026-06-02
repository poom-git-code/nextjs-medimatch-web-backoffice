import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@libs/utils/css";

const buttonVariants = cva(
	"cursor-pointer! inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-all disabled:pointer-events-none disabled:opacity-30 [&_svg]:pointer-events-none shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
	{
		variants: {
			variant: {
				primary: "bg-text-primary text-white shadow-xs hover:bg-primary-hover rounded-sm",
				primaryNormal:"bg-primary-active-500 text-white shadow-xs hover:bg-primary-active-500-hover rounded-sm",
				primaryOutline:
					"border text-bold border-primary rounded-sm text-text-primary bg-white shadow-xs hover:bg-primary-outline dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
				primaryText: "text-cherry-red-600 hover:text-cherry-red-800 disabled:text-gray-600",
				grey: "bg-gray-200 text-gray-600 shadow-xs hover:bg-gray-300",
				greyOutline:
					"border text-bold border-gray-200 text-gray-600 bg-white shadow-xs hover:bg-gray-100 hover:text-gray-600 dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
				greyText: "text-gray-600 hover:bg-gray-100",
				destructive: "bg-red-600 text-white shadow-xs hover:bg-red-800",
				destructiveOutline:
					"border text-bold border-red-200 text-red-600 bg-white shadow-xs hover:bg-red-50 hover:text-red-600 dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
				destructiveText: "text-red-600 hover:bg-red-100",
				success:
					"bg-success-green-primary text-white shadow-sm hover:bg-success-green-primary-hover rounded-sm",
				info: "bg-info-blue-primary text-white shadow-sm hover:bg-info-blue-primary-hover rounded-sm",
				reject:
					"border text-bold border-error-red-reject-500 rounded-sm text-error-red-reject bg-white shadow-xs hover:bg-error-red-reject/10 dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
				edit: "bg-edit-surface-warning-300 border text-white rounded-sm shadow-xs hover:bg-edit-surface-warning-300-hover",
				closeJob:
					"bg-error-red-icon border text-white rounded-sm shadow-xs hover:bg-error-red-icon-hover",
				cancel: "border border-nuetral-light-50! text-text-nuetral-dark-600 rounded-sm shadow-xs hover:bg-nuetral-light-50",
				normal: "bg-nuetral-light-50! text-text-slate-gray rounded-sm shadow-2x hover:bg-white!",
				primaryBlueMain: "bg-primary-blue-main! text-white shadow-xs hover:bg-primary-hover rounded-sm"
			},
			size: {
				xs: "h-7 px-2 py-2 text-sm [&_svg:not([class*='size-'])]:size-4",
				s: "h-8 px-2 py-2 text-sm [&_svg:not([class*='size-'])]:size-4",
				m: "h-9 px-2 py-2 text-sm [&_svg:not([class*='size-'])]:size-4",
				l: "h-11 px-2 py-2 text-base [&_svg:not([class*='size-'])]:size-5",
				xl: "h-12 px-2 py-2 text-base [&_svg:not([class*='size-'])]:size-6",
			},
		},
		defaultVariants: {
			variant: "primary",
			size: "m",
		},
	},
);

function Button({
	className,
	variant,
	size,
	asChild = false,
	children,
	...props
}: React.ComponentProps<"button"> &
	VariantProps<typeof buttonVariants> & {
		asChild?: boolean;
	}) {
	const Comp = asChild ? Slot : "button";

	return (
		<Comp
			data-slot="button"
			className={cn(buttonVariants({ variant, size, className }))}
			{...props}
		>
			{children}
		</Comp>
	);
}

export { Button, buttonVariants };
