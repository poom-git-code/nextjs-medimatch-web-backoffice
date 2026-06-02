"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@libs/utils/css";

export interface StepperProps {
	step: number;
	title: string;
	status: "completed" | "current" | "upcoming" | "disabled";
	type: "begin" | "end" | "middle";
	onClick?: () => void;
}

const Stepper: React.FC<StepperProps> = ({ step, title, status, type, onClick }) => {
	const stepNumber = React.useMemo(() => {
		if (status === "current")
			return (
				<div className="flex items-center justify-center border-2 border-gray-50 rounded-full">
					<div className="flex flex-col items-center justify-center w-5 h-5 rounded-full border-2 border-text-secondary">
						<h4 className="text-xs text-text-secondary font-semibold text-center mt-[0.5px]">
							{step}
						</h4>
					</div>
				</div>
			);
		if (status === "completed")
			return (
				<div className="flex items-center justify-center border-2 border-cherry-red-600 rounded-full">
					<div className="flex flex-col items-center justify-center w-5 h-5 rounded-full bg-cherry-red-600">
						<Check
							className="size-3 text-white animate-in fade-in-0 zoom-in-95 duration-300"
							strokeWidth={4}
						/>
					</div>
				</div>
			);
		if (status === "upcoming" || status === "disabled")
			return (
				<div className="flex items-center justify-center border-2 border-gray-50 rounded-full">
					<div className="flex flex-col items-center justify-center w-5 h-5 rounded-full border-2 border-gray-200 bg-gray-50">
						<h4 className="text-xs text-gray-200 font-semibold text-center mt-[0.5px]">{step}</h4>
					</div>
				</div>
			);
	}, [step, status]);

	return (
		<div className="flex items-center justify-center gap-2 relative w-full">
			{type === "begin" ||
				(type === "middle" && (
					<div
						className={cn(
							"absolute z-0 -right-2.5 top-[10.5px] w-1/2 h-[2px] bg-[#EDEDF5] transition-all duration-500 ease-in-out",
							status === "completed" && "bg-cherry-red-600",
							status === "disabled" && "bg-text-secondary",
						)}
					/>
				))}
			<div
				className={cn(
					"flex z-10 flex-col items-center justify-center gap-1 transition-all duration-200 ease-in-out hover:scale-105 active:scale-95",
					onClick && "cursor-pointer",
					status === "disabled" && "cursor-not-allowed opacity-50",
				)}
				onClick={onClick}
			>
				{stepNumber}
				<h4 className="text-sm text-text-primary font-semibold transition-all duration-200">
					{title}
				</h4>
			</div>
			{type === "end" ||
				(type === "middle" && (
					<div
						className={cn(
							"absolute z-0 -left-2.5 top-[10.5px] w-1/2 h-[2px] bg-[#EDEDF5] transition-all duration-500 ease-in-out",
							status === "completed" && "bg-cherry-red-600",
							status === "current" && "bg-cherry-red-600",
						)}
					/>
				))}
		</div>
	);
};

const StepperContainer: React.FC<{ children: React.ReactNode; className?: string }> = ({
	children,
	className,
}) => {
	return (
		<div className={cn("inline-flex items-center justify-center gap-2 relative w-full", className)}>
			{children}
		</div>
	);
};

Stepper.displayName = "Stepper";
StepperContainer.displayName = "StepperContainer";

export { Stepper, StepperContainer };
