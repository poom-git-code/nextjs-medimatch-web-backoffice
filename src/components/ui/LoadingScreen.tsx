import { cn } from "@libs/utils/css";

export interface LoadingScreenProps {
	className?: string;
	loadingText?: string;
}
export const LoadingScreen = ({ className, loadingText }: LoadingScreenProps) => {
	return (
		<div
			className={cn(
				"flex items-center justify-center text-3xl text-text-primary h-full w-full",
				className,
			)}
		>
			<div className="flex flex-col items-center justify-center animate-pulse">
				<div className="flex items-center gap-2">
					<h1 className="text-base font-semibold text-black">{loadingText}</h1>
				</div>
			</div>
		</div>
	);
};
