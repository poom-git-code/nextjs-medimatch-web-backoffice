// Values match job_statuses.name in DB (lowercase, used as API filter value)
export enum JobStatusName {
	OPEN = "open",
	PRE_SCHEDULE = "pending schedule",
	PENDING = "pending approval",
	CLOSED = "closed",
	REJECTED = "rejected",
}

export enum JobTypeName {
	FULLTIME = "FULLTIME",
	PARTTIME = "PARTTIME",
}

export type JobStatusBadgeColor = "green" | "gray" | "yellow" | "red";

export const JOB_STATUS_COLOR_MAP: Record<string, JobStatusBadgeColor> = {
	open: "green",
	"pending schedule": "gray",
	"pending approval": "yellow",
	closed: "gray",
	rejected: "red",
};

// Maps DB status name → i18n key under "status.*" for display label (BR-05)
export const JOB_STATUS_LABEL_KEY_MAP: Record<string, string> = {
	open: "status.open",
	"pending schedule": "status.pre_schedule",
	"pending approval": "status.pending",
	closed: "status.closed",
	rejected: "status.rejected",
};

export interface JobListItem {
	id: number;
	jobCode: string;
	title: string;
	description: string;
	date: string;
	status: { id: number; name: string };
	shiftType: { id: number; name: string; startTime: string; endTime: string };
	requirements: {
		roleId: number;
		workExperiences: string;
		maximumApplicants: number;
		wage: number;
	};
	departments: { departments_id: number; departments_name: string };
	facilities: { facilities_id: number; facilities_name: string };
	role: { role_id: number; role_name: string };
	autoCloseType: string;
	createdAt: string;
	applicationDeadline: string | null;
	publishGroup: string;
	applicantCount: number;
	hiredCount: number;
	requiredPositions: number;
}

export interface JobListQueryParams {
	departmentId?: number;
	month: number;
	year: number;
	page: number;
	limit: number;
	search?: string;
	status?: string;
}

export interface JobListResponse {
	data: JobListItem[];
	meta: {
		total: number;
		page: number;
		limit: number;
		totalPages: number;
	};
}
