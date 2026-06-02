"use client";

import { Tab, TabBar } from "@components/ui/Tabs";
import { cn } from "@libs/utils/css";
import * as React from "react";

interface TabItem {
	id: string;
	label: string;
	icon?: React.ReactNode;
	disabled?: boolean;
	tooltip?: string;
}

interface ActionTabBarProps {
	tabs: TabItem[];
	activeTab: string;
	onTabChange: (id: string) => void;
	className?: string;
	activeColor?: string;
	notActiveColor?: string;
	tabBarClassName?: string;
}

export const ActionTabBar = ({
	tabs,
	activeTab,
	onTabChange,
	className,
	activeColor,
	notActiveColor,
	tabBarClassName,
}: ActionTabBarProps) => {
	return (
		<TabBar className={cn(tabBarClassName)}>
			<div className={cn("flex gap-2", className)}>
				{tabs.map((tab) => (
					<Tab
						key={tab.id}
						tabName={tab.label}
						isActive={activeTab === tab.id}
						onClick={() => onTabChange(tab.id)}
						icon={tab.icon}
						disabled={tab.disabled}
						tooltipMessage={tab.tooltip}
						activeColor={activeColor}
						notActiveColor={notActiveColor}
					/>
				))}
			</div>
		</TabBar>
	);
};
