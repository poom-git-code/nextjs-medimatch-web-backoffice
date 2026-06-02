import { cn } from "@libs/utils/css";
import CheckIcon from "@mui/icons-material/Check";

export const CreditAllocation = ({ className, detail }: { className?: string; detail?: string }) => {
	return (
		<div className={cn("flex items-start gap-2", className)}>
			<CheckIcon className="h-[15x]! w-4.5!" />
			<p className="text-sm font-normal text-text-gray-body">{detail}</p>
		</div>
	);
};
