import React, { createContext, useContext, useState, ReactNode } from "react";

export interface NavigationItem {
	id: string;
	label: string;
	href: string;
	icon?: React.ComponentType<{ className?: string }>;
}

interface NavbarContextType {
	isCollapsed: boolean;
	setIsCollapsed: (collapsed: boolean) => void;
	activeItemId?: string;
	setActiveItemId: (id: string | undefined) => void;
	onItemClick?: (item: NavigationItem) => void;
	setOnItemClick: (handler: ((item: NavigationItem) => void) | undefined) => void;
	userRole?: string;
	defaultActiveId?: string;
}

const NavbarContext = createContext<NavbarContextType | undefined>(undefined);

export function NavbarProvider({
	children,
	defaultCollapsed = false,
	activeItemId: initialActiveItemId,
	onItemClick: initialOnItemClick,
	userRole,
	defaultActiveId,
}: {
	children: ReactNode;
	defaultCollapsed?: boolean;
	activeItemId?: string;
	onItemClick?: (item: NavigationItem) => void;
	userRole?: string;
	defaultActiveId?: string;
}) {
	const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
	const [activeItemId, setActiveItemId] = useState<string | undefined>(initialActiveItemId);
	const [onItemClick, setOnItemClick] = useState<((item: NavigationItem) => void) | undefined>(initialOnItemClick);

	return (
		<NavbarContext.Provider
			value={{
				isCollapsed,
				setIsCollapsed,
				activeItemId,
				setActiveItemId,
				onItemClick,
				setOnItemClick,
				userRole,
				defaultActiveId,
			}}
		>
			{children}
		</NavbarContext.Provider>
	);
}

export function useNavbar() {
	const context = useContext(NavbarContext);
	if (context === undefined) {
		throw new Error("useNavbar must be used within a NavbarProvider");
	}
	return context;
}
