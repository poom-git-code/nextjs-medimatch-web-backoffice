import { Loader2 } from "lucide-react";
import { cn } from "@libs/utils/css";

export const LoadingSpin = ({ className }: { className?: string }) => {
	return <Loader2 className={cn("mr-2 h-4 w-4 animate-spin", className)} />;
};
