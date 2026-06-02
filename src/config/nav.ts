import { IconWork } from "@assets/icons/Work";
import { IconSettings } from "@assets/icons/settings";
import { Roles } from "@shared/types/roles";

export type NavItem = {
	id: string;
	label: string;
	href: string;
	badge?: string;
	allowedRoles?: Roles[];
};

export type NavSection = {
	section: string;
	icon?: React.ComponentType<{ className?: string }>;
	allowedRoles?: Roles[];
	items?: NavItem[];
	href?: string;
};

export const navConfig: NavSection[] = [
	{
		section: "Jobs",
		icon: IconWork,
		allowedRoles: [Roles.PARTNER_ADMIN, Roles.SUPERVISOR],
		items: [
			{
				id: "pending",
				label: "Pending Requests",
				href: "/jobs/pending-requests/",
				allowedRoles: [Roles.PARTNER_ADMIN],
			},
			{
				id: "status",
				label: "Job List",
				href: "/jobs/job-list/",
				allowedRoles: [Roles.PARTNER_ADMIN, Roles.SUPERVISOR],
			},
			{
				id: "activity",
				label: "Activity Log",
				href: "/jobs/activity-log/",
				allowedRoles: [Roles.PARTNER_ADMIN],
			},
		],
	},
	{
		section: "Credit Management",
		icon: IconSettings,
		allowedRoles: [Roles.PARTNER_ADMIN],
		href: "/settings/credit-management/",
	},
];
