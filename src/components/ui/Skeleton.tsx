import React from "react";
import { cn } from "@libs/utils/css";

interface SkeletonProps {
	className?: string;
	children?: React.ReactNode;
	isLoading?: boolean;
	variant?: "text" | "circular" | "rectangular" | "rounded";
	width?: string | number;
	height?: string | number;
	lines?: number;
}

interface SkeletonWrapperProps {
	isLoading: boolean;
	children: React.ReactNode;
	fallback?: React.ReactNode;
	className?: string;
}

// Base Skeleton component
export const Skeleton: React.FC<SkeletonProps> = ({
	className,
	variant = "rectangular",
	width,
	height,
	lines = 1,
	...props
}) => {
	const baseClasses = "animate-pulse bg-gray-200";

	const variantClasses = {
		text: "h-4 rounded",
		circular: "rounded-full",
		rectangular: "rounded-none",
		rounded: "rounded-lg",
	};

	const style: React.CSSProperties = {};
	if (width) style.width = typeof width === "number" ? `${width}px` : width;
	if (height) style.height = typeof height === "number" ? `${height}px` : height;

	if (variant === "text" && lines > 1) {
		return (
			<div className={cn("space-y-2", className)}>
				{Array.from({ length: lines }).map((_, index) => (
					<div
						key={index}
						className={cn(baseClasses, variantClasses[variant])}
						style={index === lines - 1 ? { ...style, width: "75%" } : style}
						{...props}
					/>
				))}
			</div>
		);
	}

	return (
		<div className={cn(baseClasses, variantClasses[variant], className)} style={style} {...props} />
	);
};

// Skeleton wrapper component that conditionally shows skeleton or content
export const SkeletonWrapper: React.FC<SkeletonWrapperProps> = ({
	isLoading,
	children,
	fallback,
	className,
}) => {
	if (isLoading) {
		return <div className={className}>{fallback || <Skeleton />}</div>;
	}

	return <>{children}</>;
};

// Predefined skeleton components for common use cases
export const TextSkeleton: React.FC<{ lines?: number; className?: string }> = ({
	lines = 1,
	className,
}) => <Skeleton variant="text" lines={lines} className={className} />;

export const CircularSkeleton: React.FC<{ size?: number; className?: string }> = ({
	size = 40,
	className,
}) => <Skeleton variant="circular" width={size} height={size} className={className} />;

export const CardSkeleton: React.FC<{ className?: string }> = ({ className }) => (
	<div className={cn("p-4 space-y-3", className)}>
		<Skeleton variant="rounded" height={200} />
		<TextSkeleton lines={2} />
		<div className="flex items-center space-x-2">
			<CircularSkeleton size={32} />
			<TextSkeleton />
		</div>
	</div>
);

export const TableRowSkeleton: React.FC<{ columns?: number; className?: string }> = ({
	columns = 4,
	className,
}) => (
	<tr className={className}>
		{Array.from({ length: columns }).map((_, index) => (
			<td key={index} className="px-4 py-2">
				<Skeleton variant="text" />
			</td>
		))}
	</tr>
);

export const ButtonSkeleton: React.FC<{ className?: string }> = ({ className }) => (
	<Skeleton variant="rounded" height={40} width={120} className={className} />
);

export const AvatarSkeleton: React.FC<{ size?: "sm" | "md" | "lg"; className?: string }> = ({
	size = "md",
	className,
}) => {
	const sizeMap = {
		sm: 32,
		md: 40,
		lg: 56,
	};

	return <CircularSkeleton size={sizeMap[size]} className={className} />;
};

export const BarChartSkeleton: React.FC<{ className?: string; barHeights?: number[] }> = ({
	className,
	barHeights = [120, 100, 140, 180, 160],
}) => {
	return (
		<div className={cn("relative flex items-end justify-between gap-7 h-56 w-full", className)}>
			{barHeights.map((height, index) => (
				<div key={index} className="flex-1 flex flex-col items-center gap-2">
					<Skeleton variant="rounded" height={height} className="w-full" />
				</div>
			))}
		</div>
	);
};
