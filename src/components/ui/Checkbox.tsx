import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check, Minus } from "lucide-react";
import { cn } from "@libs/utils/css";
import { cva, VariantProps } from "class-variance-authority";

const checkboxVariants = cva(
	"peer h-4 w-4 shrink-0 border border-gray-500 bg-white shadow-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry-red-600/50 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 rounded-[2px] cursor-pointer",
	{
		variants: {
			variant: {
				primary:
					"border-2 border-action-active-560 data-[state=checked]:bg-primary-active-500 data-[state=checked]:border-primary-active-500 data-[state=checked]:text-white hover:border-primary-active-500 font-normal text-[16px]",
			},
		},
		defaultVariants: {
			variant: "primary",
		},
	},
);

const Checkbox = React.forwardRef<
	React.ElementRef<typeof CheckboxPrimitive.Root>,
	React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> & {
		indeterminate?: boolean;
	} & VariantProps<typeof checkboxVariants>
>(({ className, variant, indeterminate, ...props }, ref) => (
	<CheckboxPrimitive.Root
		ref={ref}
		className={cn(checkboxVariants({ variant, className }))}
		{...props}
	>
		<CheckboxPrimitive.Indicator className={cn("flex items-center justify-center text-current")}>
			{indeterminate ? (
				<Minus className="size-[70%]" strokeWidth={3} />
			) : (
				<Check className="size-[70%]" strokeWidth={3} />
			)}
		</CheckboxPrimitive.Indicator>
	</CheckboxPrimitive.Root>
));
Checkbox.displayName = CheckboxPrimitive.Root.displayName;

export { Checkbox };
