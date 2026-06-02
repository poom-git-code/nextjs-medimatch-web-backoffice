import { cn } from "@libs/utils/css";
import { SquaresExcludeIcon } from "lucide-react";

export const InlineError = ({
	icon = <SquaresExcludeIcon className="size-4" />,
	errorMessage,
	className,
}: {
	icon?: React.ReactNode;
	errorMessage?: string;
	className?: string;
}) => {
	if (!errorMessage)
		return (
			<div className={cn("text-error-red-600 pt-1.5 flex items-start gap-1 px-2", className)}>
				{" "}
			</div>
		);
	return (
		<div className={cn("text-error-red-600 pt-1.5 flex items-start gap-1 px-2", className)}>
			{icon && (
				<div className="h-4 w-4">
					{icon}
				</div>
			)}
			<p className="font-medium text-xs">{errorMessage}</p>
		</div>
	);
};
