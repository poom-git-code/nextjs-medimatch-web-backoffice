import { useRef, useEffect } from "react";
import { LoadingScreen } from "@components/ui/LoadingScreen";
import useUserContext from "@hooks/useUserContext";
import { cn } from "@libs/utils/css";
import Navbar from "../shared/Navbar/Navbar";
import { NavItem } from "../shared/Navbar/NavbarItem";
import { NavbarSection } from "../shared/Navbar/NavbarSection";
import { Sidebar } from "@components/shared/Sidebar";
import { navConfig } from "@config/nav";
import { CustomBreadcrumb } from "@components/shared/Breadcrumb/CustomBreadcrumb";
import { useGenerateBreadcrumbs } from "@components/shared/Breadcrumb/BreadcrumbGenerator";
import { usePathname } from "next/navigation";
import medimatchLogo from "@assets/images/medimatch-logo.svg";
import Image from "next/image";
import keycloak from "@libs/keycloak";
import { Roles } from "@shared/types/roles";
import { usePendingApprovalCountQuery } from "@features/pending-requests/hooks/usePendingApprovalCountQuery";

interface ProtectLayoutProps {
	children: React.ReactNode;
	className?: string;
	pageName?: string;
}

export function ProtectLayout({ children, className, pageName }: Readonly<ProtectLayoutProps>) {
	const { state: userState } = useUserContext();
	const breadcrumbItems = useGenerateBreadcrumbs(navConfig);

	const pathname = usePathname();
	const mainRef = useRef<HTMLElement>(null);

	useEffect(() => {
		mainRef.current?.scrollTo({ top: 0, left: 0, behavior: "instant" });
	}, [pathname]);

	const userRole = keycloak.tokenParsed?.role as Roles | undefined;
	const facilityId = userState.facilityId ?? 0;

	// Sidebar badge count for Partner Admin — polls every 1 minute (BR badge count)
	const { count: pendingApprovalCount } = usePendingApprovalCountQuery(
		facilityId,
		userRole === Roles.PARTNER_ADMIN,
	);

	const filteredNavConfig = navConfig
		.filter((section) => {
			if (!section.allowedRoles || section.allowedRoles.length === 0) return true;
			return userRole && section.allowedRoles.includes(userRole);
		})
		.map((section) => {
			if (!section.items) return section;
			return {
				...section,
				items: section.items.map((item) =>
					item.id === "pending" && pendingApprovalCount > 0
						? { ...item, badge: String(pendingApprovalCount) }
						: item,
				),
			};
		});

	return (
		<div className="flex h-screen overflow-hidden bg-primary-blue-main">
			<Navbar
				header={{ logo: <Image src={medimatchLogo} alt="MediMatch" />, title: "MEDI MATCH" }}
				activeItemId="Overview"
			>
				{filteredNavConfig.map((sec) => (
					<NavbarSection
						id={sec.section}
						key={sec.section}
						label={sec.section}
						href={sec.href}
						icon={sec.icon}
						allowedRoles={sec.allowedRoles}
					>
						{sec.items?.map((item) => (
							<NavItem key={item.id} item={item} />
						))}
					</NavbarSection>
				))}
			</Navbar>
			{userState.isLoading && <LoadingScreen />}
			{!userState.isLoading && (
				<div className="flex-1 pt-1 grid grid-rows-[auto_auto_1fr] overflow-hidden bg-surface md:rounded-l-[20px]">
					<div className="flex gap-1 px-6 border-gray-50 py-3 justify-between items-center">
						<h1 className="text-2xl text-text-primary font-semibold">{pageName}</h1>
						<Sidebar />
					</div>
					<CustomBreadcrumb items={breadcrumbItems} />
					<main ref={mainRef} className={cn("overflow-hidden px-6 pb-6 mt-6", className)}>
						{children}
					</main>
				</div>
			)}
		</div>
	);
}

export default ProtectLayout;
