export const applicationPublicPaths = ["/sign-in", "/404", "/403"] as const;
export const applicationPrivatePaths = [
	"/jobs/pending-requests",
	"/jobs/pending-requests/request-detail",
	"/jobs/job-list",
	"/jobs/job-list/create-job",
	"/jobs/job-list/edit-job",
	"/jobs/job-list/job-detail",
	"/jobs/activity-log",
	"/settings/credit-management",
	"/settings/organization-profile",
] as const;

export type ApplicationPublicPaths = (typeof applicationPublicPaths)[number];
export type ApplicationPrivatePaths = (typeof applicationPrivatePaths)[number];
export type ApplicationPaths = ApplicationPublicPaths | ApplicationPrivatePaths;

export const resolveApplicationPath = (path: ApplicationPaths, params?: Record<string, string>) => {
	if (
		!applicationPrivatePaths.includes(path as ApplicationPrivatePaths) &&
		!applicationPublicPaths.includes(path as ApplicationPublicPaths)
	)
		return "/404";
	if (params) {
		return path.replace(/\/:([^/]+)/g, (match, param) => params[param] || match);
	}
	return path;
};
