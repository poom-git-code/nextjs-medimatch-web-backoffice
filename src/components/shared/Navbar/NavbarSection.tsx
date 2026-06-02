import { cn } from "@libs/utils/css";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavbar } from "./NavbarContext";
import { useRouter } from "next/navigation";
import { useRequireRoles } from "@hooks/useRequireRoles";
import { Roles } from "@shared/types/roles";

interface NavbarSectionProps {
	id: string;
	label: string;
	icon?: React.ComponentType<{ className?: string }>;
	children: React.ReactNode;
	defaultExpanded?: boolean;
	allowedRoles?: Roles[];
	href?: string;
}

export const NavbarSection = ({
	id,
	label,
	icon: Icon,
	children,
	defaultExpanded = true,
	allowedRoles,
	href,
}: NavbarSectionProps) => {
	const { t } = useTranslation();
	const { isAllowed } = useRequireRoles(allowedRoles ?? [], false);
	const [isExpanded, setIsExpanded] = useState(defaultExpanded);
	const { isCollapsed, activeItemId, setActiveItemId } = useNavbar();
	const isActive = activeItemId === id;
	const router = useRouter();

	if (allowedRoles && !isAllowed) return null;

	const handleClick = () => {
		setActiveItemId(id);
		if (!href) return;
		router.push(href);
	};

	// กรณีที่ 1: เมนูเดี่ยว (เช่น Overview) ไม่มี children
	if (!children) {
		return (
			<button
				onClick={handleClick}
				className={cn(
					"flex w-full items-center gap-4 px-3 py-3 rounded-lg transition-all cursor-pointer font-semibold text-[16px]",
					isActive
						? "bg-white text-primary-blue-main"
						: "text-white hover:bg-white hover:text-primary-blue-main",
					isCollapsed && "justify-center",
				)}
			>
				{Icon && <Icon className="size-6 shrink-0" />}
				{!isCollapsed && <span className="flex-1 truncate text-left">{t(label)}</span>}
			</button>
		);
	}

	// กรณีที่ 2: เมนูที่มีเมนูย่อย (เช่น Jobs, Settings)
	return (
		<div className="space-y-1">
			<button
				onClick={() => setIsExpanded(!isExpanded)}
				className={cn(
					"flex w-full items-center gap-4 px-3 py-3 rounded-lg transition-all cursor-pointer font-semibold text-[16px]",
					isActive
						? "bg-white text-primary-blue-main"
						: "text-white hover:bg-white hover:text-primary-blue-main",
					isCollapsed && "justify-center",
				)}
			>
				{Icon && <Icon className="size-6 shrink-0" />}

				{!isCollapsed && (
					<>
						<span className="flex-1 truncate text-left">{t(label)}</span>
						<ChevronDown
							className={cn(
								"h-5 w-5 shrink-0 transition-transform duration-200",
								isExpanded ? "rotate-0" : "-rotate-90",
							)}
						/>
					</>
				)}
			</button>

			{isExpanded && !isCollapsed && <div className="space-y-1 pl-2">{children}</div>}

			{isExpanded && isCollapsed && <div className="space-y-1">{children}</div>}
		</div>
	);
};
