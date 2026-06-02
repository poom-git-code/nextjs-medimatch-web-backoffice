"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Grip, LogOut, User } from "lucide-react";
import { cn } from "@libs/utils/css";
import LanguageSwitcher from "./LanguageSwitcher";
import { useKeycloak } from "@providers/KeycloakProvider";
import useUserContext from "@hooks/useUserContext";
import { env } from "@config/env";
import { NavbarPackages } from "@features/list-my-package";
import { formatRole } from "@libs/utils/formatters";
import { Roles } from "@shared/types/roles";

type AppMenuItem = { name: string; icon?: string; comingSoon?: boolean; href?: string };

const APP_MENU_ITEMS: AppMenuItem[] = [
	{ name: "Medi Work", icon: "/icons/medi-work.webp", href: env.mediworkWebUrl },
	{ name: "Medi Match", icon: "/icons/medi-match.webp" },
	{ name: "Medi Pay", icon: "/icons/medi-pay.webp", comingSoon: true },
	{ name: "Medi Stock", icon: "/icons/medi-stock.webp", comingSoon: true },
	{ name: "Medi Care", icon: "/icons/medi-care.webp", comingSoon: true },
	{ name: "Medi Refer", icon: "/icons/medi-refer.webp", comingSoon: true },
];

function UserAvatar({ src, size = 40, className }: { src?: string | null; size?: number; className?: string }) {
	const [imgError, setImgError] = useState(false);
	const style = { width: size, height: size };

	if (src && !imgError) {
		return (
			<div
				className={cn("rounded-full overflow-hidden border-2 border-gray-100 shrink-0", className)}
				style={style}
			>
				<img
					src={src}
					alt="User avatar"
					className="w-full h-full object-cover"
					onError={() => setImgError(true)}
				/>
			</div>
		);
	}

	return (
		<div
			className={cn(
				"rounded-full border-2 border-gray-100 bg-gray-100 flex items-center justify-center shrink-0",
				className,
			)}
			style={style}
		>
			<User className="text-gray-400" size={size * 0.5} />
		</div>
	);
}

export const Sidebar = () => {
	const { logout } = useKeycloak();
	const {
		state: { facilityName, firstName, lastName, role, profileImage },
	} = useUserContext();

	const [activeMenu, setActiveMenu] = useState<"app" | "profile" | null>(null);

	const appMenuRef = useRef<HTMLDivElement | null>(null);
	const profileMenuRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			const target = event.target as Element | null;
			if (
				target?.closest("[data-radix-popper-content-wrapper]") ||
				target?.closest("[role='listbox']")
			) {
				return;
			}
			const insideAny =
				appMenuRef.current?.contains(event.target as Node) ||
				profileMenuRef.current?.contains(event.target as Node);
			if (!insideAny) setActiveMenu(null);
		};

		const handleKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") setActiveMenu(null);
		};

		document.addEventListener("mousedown", handleClickOutside);
		document.addEventListener("keydown", handleKey);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
			document.removeEventListener("keydown", handleKey);
		};
	}, []);

	return (
		<header className="h-18 w-full bg-white border-b border-gray-100 px-5 flex items-center justify-between shadow-md rounded-[15px]">
			<div className="flex items-center gap-2">
				<h1 className="text-[#2D3748] font-bold text-lg">{facilityName}</h1>
			</div>

			<div className="flex items-center gap-5 sm:gap-6">
				<NavbarPackages />

				{/* App Switcher */}
				<div className="relative" ref={appMenuRef}>
					<button
						aria-haspopup="true"
						aria-expanded={activeMenu === "app"}
						onClick={() => setActiveMenu((m) => (m === "app" ? null : "app"))}
						className={cn(
							"p-2 transition-colors rounded-full",
							activeMenu === "app"
								? "text-gray-600 bg-gray-50"
								: "text-icon-primary hover:text-gray-600 hover:bg-gray-50",
						)}
						aria-label="Open app switcher"
					>
						<Grip className="size-7" strokeWidth={2.5} />
					</button>

					{activeMenu === "app" && (
						<div
							className="absolute right-0 top-[calc(100%+16px)] z-50 w-[340px] bg-white rounded-3xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] border border-gray-50 p-6"
							role="dialog"
						>
							<div className="absolute -top-2 right-8 w-4 h-4 bg-white rotate-45 border-l border-t border-gray-50" />
							<div className="flex items-center justify-center gap-1 border-b border-gray-200 pb-4 mb-6">
								<img src="/icons/mediact.webp" alt="Mediact" className="h-8 w-auto" />
								<h2 className="text-lg font-semibold text-text-heading">MediAct</h2>
							</div>
							<div className="grid grid-cols-3 gap-y-6 gap-x-2">
								{APP_MENU_ITEMS.map((app, index) => (
									<button
										key={index}
										className="flex flex-col items-center justify-start group"
										disabled={app.comingSoon || !app.href}
										onClick={() => {
											if (app.href) window.open(app.href, "_blank");
											setActiveMenu(null);
										}}
									>
										<div className="h-12 w-12 rounded-xl flex items-center justify-center mb-2 transition-transform group-hover:scale-105 bg-white border border-gray-100">
											{app.icon ? (
												<img src={app.icon} alt={app.name} className="h-8 w-8 object-contain" />
											) : (
												<div className="h-8 w-8 bg-gray-200 rounded-md" />
											)}
										</div>
										<span className="text-[13px] font-medium text-[#4A5568]">{app.name}</span>
										{app.comingSoon && (
											<span className="text-[10px] text-gray-400 mt-0.5">Coming Soon</span>
										)}
									</button>
								))}
							</div>
						</div>
					)}
				</div>

				{/* User profile dropdown */}
				<div className="relative" ref={profileMenuRef}>
					<div
						className="flex items-center gap-2 cursor-pointer group"
						onClick={() => setActiveMenu((m) => (m === "profile" ? null : "profile"))}
					>
						<UserAvatar src={profileImage} size={40} />
						<ChevronDown
							className={cn(
								"size-4 text-gray-400 group-hover:text-gray-600 transition-transform duration-200",
								activeMenu === "profile" && "rotate-180",
							)}
						/>
					</div>

					{activeMenu === "profile" && (
						<div
							className="absolute right-0 top-[calc(100%+16px)] z-50 w-[310px] bg-white rounded-[24px] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] border border-gray-50 px-6 py-6"
							role="dialog"
						>
							<div className="flex flex-col items-center mb-5">
								<UserAvatar src={profileImage} size={60} className="mb-3" />
								<h3 className="text-lg font-semibold text-[#1A202C]">
									{firstName} {lastName}
								</h3>
								{role && (
									<p className="text-[15px] font-medium text-[#A0AEC0] mt-0.5">
										{formatRole(role.name as unknown as Roles)}
									</p>
								)}
							</div>

							<hr className="border-gray-100 mb-2" />

							<button
								onClick={() => {
									window.location.href = `${env.portalWebUrl}profile`;
									setActiveMenu(null);
								}}
								className="w-full text-left py-3 text-[16px] font-medium text-[#4A5568] hover:text-gray-900 transition-colors cursor-pointer"
							>
								My Profile
							</button>

							<hr className="border-gray-100 mt-2 mb-5" />

							<div className="flex items-center justify-between">
								<LanguageSwitcher />

								<button
									className="flex items-center gap-2 text-[#FF3B30] hover:text-red-700 transition-colors font-medium text-[16px]"
									onClick={logout}
								>
									<LogOut className="size-5" />
									Log Out
								</button>
							</div>
						</div>
					)}
				</div>
			</div>
		</header>
	);
};
