import { Button } from "@components/ui/Button";
import { cn } from "@libs/utils/css";
import { env } from "@config/env";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { NavbarProvider, NavigationItem } from "./NavbarContext";

interface NavbarHeaderProps {
	title?: string;
	subtitle?: string;
	logo?: React.ReactNode;
}

interface NavbarProps {
	className?: string;
	defaultCollapsed?: boolean;
	header?: NavbarHeaderProps;
	children?: React.ReactNode;
	activeItemId?: string;
	onItemClick?: (item: NavigationItem) => void;
	collapsedWidth?: string;
	expandedWidth?: string;
	contentClassName?: string;
}

function NavbarContent({
	className,
	defaultCollapsed,
	header,
	children,
	collapsedWidth = "w-18",
	expandedWidth = "w-[260px]",
	contentClassName,
}: Omit<NavbarProps, "activeItemId" | "onItemClick">) {
	const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed ?? false);

	const toggleCollapse = () => {
		setIsCollapsed(!isCollapsed);
	};

	return (
		<div
			className={cn(
				"md:flex hidden",
				"flex-col bg-primary-blue-main border-r border-divider-gray transition-all duration-300 ease-in-out border-0",
				"rounded-2xl",
				isCollapsed ? collapsedWidth : expandedWidth,
				className,
			)}
		>
			{/* {header && (
				<div className={cn("flex items-center p-4 relative", isCollapsed && "justify-center")}>
					<div
						className={cn(
							"flex items-center gap-2.5 overflow-hidden",
							isCollapsed && "justify-center",
						)}
					>
						{header.logo && <div className="shrink-0">{header.logo}</div>}
						{!isCollapsed && (
							<div>
								{header.title && (
									<h1 className="font-bold text-text-primary text-base truncate">{header.title}</h1>
								)}
								{header.subtitle && (
									<p className="text-xs font-light text-text-tertiary truncate">
										{header.subtitle}
									</p>
								)}
							</div>
						)}
					</div>
					<Button
						variant="greyText"
						size="xs"
						onClick={toggleCollapse}
						className="p-1 h-6 w-6 absolute -right-3 bg-white border border-divider-gray bottom-3.5"
					>
						{isCollapsed ? (
							<ChevronRight className="h-4 w-4" />
						) : (
							<ChevronLeft className="h-4 w-4" />
						)}
					</Button>
				</div>
			)} */}

			{/* Floating Toggle Button */}
			{/* <Button
				variant="greyText"
				onClick={toggleCollapse}
				className={cn(
					"absolute top-3.5 h-6 w-6 left-3 rounded-full bg-white border border-divider-gray p-0 flex items-center justify-center shadow-md hover:scale-110 transition-all duration-300 ease-in-out",
					isCollapsed ? "ml-12" : "ml-59",
				)}
			>
				{isCollapsed ? (
					<ChevronRight className="size-4 text-text-primary" />
				) : (
					<ChevronLeft className="size-4 text-text-primary" />
				)}
			</Button> */}

			{/* Header / Logo Section */}
			{header && (
				<div className="p-6 mt-4 flex flex-row items-center justify-center">
					{!isCollapsed && header.logo}
				</div>
			)}

			<nav className={cn("flex-1 px-4 overflow-y-auto space-y-1", contentClassName)}>
				{children}
			</nav>

			{!isCollapsed && (
				<div className="py-4 text-xs text-white/40 text-center">
					Version: {env.applicationVersion}
				</div>
			)}
		</div>
	);
}

export function Navbar({
	className,
	defaultCollapsed = false,
	header,
	children,
	activeItemId,
	onItemClick,
	collapsedWidth,
	expandedWidth,
	contentClassName,
}: NavbarProps) {
	return (
		<NavbarProvider
			defaultCollapsed={defaultCollapsed}
			activeItemId={activeItemId}
			onItemClick={onItemClick}
		>
			<NavbarContent
				className={className}
				defaultCollapsed={defaultCollapsed}
				header={header}
				collapsedWidth={collapsedWidth}
				expandedWidth={expandedWidth}
				contentClassName={contentClassName}
			>
				{children}
			</NavbarContent>
		</NavbarProvider>
	);
}

export default Navbar;
