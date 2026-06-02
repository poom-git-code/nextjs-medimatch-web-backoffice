import { cn } from "@libs/utils/css";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useNavbar, NavigationItem } from "./NavbarContext";
import { useRequireRoles } from "@hooks/useRequireRoles";
import { Roles } from "@shared/types/roles";

interface NavItemProps {
	item: NavigationItem & {
		badge?: string;
		isSubItem?: boolean;
		allowedRoles?: Roles[];
	};
}

export const NavItem = ({ item }: NavItemProps) => {
	const { t } = useTranslation();
	const router = useRouter();
	const { isCollapsed, activeItemId, onItemClick, setActiveItemId } = useNavbar();
	const isActive = activeItemId === item.id;
	const { isAllowed } = useRequireRoles(item.allowedRoles ?? [], false);

	if (item.allowedRoles && !isAllowed) return null;

	const handleClick = () => {
		setActiveItemId(item.id);
		if (onItemClick) {
			onItemClick(item);
		} else {
			router.push(item.href);
		}
	};

	return (
		<button
			onClick={handleClick}
			className={cn(
				// เพิ่มคลาส group เข้าไปเพื่อช่วยจัดการสีของลูกๆ
				"group flex transition-all duration-300 cursor-pointer w-full",
				// เมื่อขยาย: ใช้ Rounded-full และระยะห่างตามดีไซน์
				!isCollapsed && "px-4 py-2 rounded-full gap-3",
				// เมื่อยุบ: จัดกึ่งกลางและทำเป็นวงกลมรอบไอคอน
				isCollapsed && "justify-center py-3 px-0",
				// สไตล์เมื่อ Active: พื้นหลังขาว ตัวหนังสือสีหลัก (แก้ typo จาก text-text-primary... เป็น text-primary...)
				isActive
					? "bg-white text-primary-blue-main"
					: "text-white hover:bg-white hover:text-primary-blue-main",
				item.badge ? "items-start" : "items-center",
			)}
		>
			{/* 1. ส่วนของไอคอน หรือ Bullet */}
			<div className="flex shrink-0 items-center justify-center">
				{isCollapsed ? (
					// เมื่อยุบจอ แสดง Icon หลักของ Item หรือ Section
					item.icon ? (
						<item.icon className="size-6" />
					) : (
						// เปลี่ยนจาก bg-white เป็น bg-current
						<div className="size-2 bg-current rounded-full transition-colors" />
					)
				) : (
					// เมื่อขยายจอ แสดง Bullet จุดเล็กๆ
					<div
						className={cn(
							"size-1.5 rounded-full transition-colors",
							// เปลี่ยนเป็น bg-current เพื่อให้จุดเปลี่ยนสีตาม Text (ขาว -> น้ำเงิน)
							"bg-current",
							item.badge && "mt-1.5",
						)}
					/>
				)}
			</div>

			{/* 2. ส่วนของตัวหนังสือ (ซ่อนเมื่อยุบจอ) */}
			{!isCollapsed && (
				<div className="flex flex-1 items-center justify-between overflow-hidden gap-2">
					<span className="text-[14px] font-medium truncate">{t(item.label)}</span>
					{item.badge && (
						<div
							className={cn(
								"flex shrink-0 items-center justify-center px-2 py-0.5 rounded-full transition-colors duration-300",
								isActive ? "bg-primary-blue-main" : "bg-white group-hover:bg-primary-blue-main",
							)}
						>
							<span
								className={cn(
									"text-[12px] font-bold transition-colors duration-300",
									isActive ? "text-white" : "text-primary-blue-main group-hover:text-white",
								)}
							>
								{item.badge}
							</span>
						</div>
					)}
				</div>
			)}
		</button>
	);
};
