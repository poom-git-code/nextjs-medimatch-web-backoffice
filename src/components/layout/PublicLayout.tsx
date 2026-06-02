import React from "react";
import { cn } from "@libs/utils/css";

interface PublicLayoutProps {
	children: React.ReactNode;
	className?: string;
}

export function PublicLayout({ children, className }: PublicLayoutProps) {
	return (
		<main className={cn("flex-1 flex items-center justify-center px-10 pb-20", className)}>
			<div className="w-full max-w-115">{children}</div>
		</main>
	);
}

export default PublicLayout;
