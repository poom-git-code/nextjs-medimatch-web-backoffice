import { BodyCreateJobPartTime } from "@features/create-job/types";
import { EditJobPayload } from "@features/edit-job/types";
import { JobDtail } from "@features/request-detail/types";
import { PackageType } from "@shared/types/packageType";
import { HeaderKeys, MediactResponse, MediactRestClient } from "./_restClient/medimatchRestClient";

export class JobService {
	constructor(private readonly restClient: MediactRestClient) {}

	static getYearsExperiencePath = () => "v2/master-data/jobs/job-experience-years";
	async getYearsExperience() {
		const url = JobService.getYearsExperiencePath();
		const response = await this.restClient.get<MediactResponse<YearsExperience[]>>(url, {});
		return response.data;
	}

	static createJobPartTimePath = (departmentId: number) =>
		`v2/medimatch-backoffice/job/departments/${departmentId}`;
	async createJobPartTime(facilityId: number, departmentId: number, body: BodyCreateJobPartTime) {
		const url = JobService.createJobPartTimePath(departmentId);
		const response = await this.restClient.post<MediactResponse<{ id: number }>>(url, {
			headers: {
				[HeaderKeys.FACILITY_ID]: facilityId.toString(),
			},
			json: body,
		});
		return { id: response.data };
	}

	static getPartTimeJobDetailPath = (jobId: number) => `v2/medimatch-backoffice/job/${jobId}`;
	async getPartTimeJobDetail(facilityId: number, jobId: number) {
		const url = JobService.getPartTimeJobDetailPath(jobId);
		const response = await this.restClient.get<MediactResponse<JobDtail>>(url, {
			headers: {
				[HeaderKeys.FACILITY_ID]: facilityId.toString(),
			},
		});
		return response.data;
	}

	static approvePartTimeJobPath = (jobId: number) =>
		`v2/medimatch-backoffice/job/${jobId}/approve`;
	async approvePartTimeJob(facilityId: number, jobId: number, facilityPackageId?: number) {
		const url = JobService.approvePartTimeJobPath(jobId);
		const response = await this.restClient.post<MediactResponse<{ id: number }>>(url, {
			headers: {
				[HeaderKeys.FACILITY_ID]: facilityId.toString(),
			},
			json: { facilityPackageId },
		});
		return response.data;
	}

	static rejectPartTimeJobPath = (jobId: number) =>
		`v2/medimatch-backoffice/job/${jobId}/reject`;
	async rejectPartTimeJob(facilityId: number, jobId: number, reason: string) {
		const url = JobService.rejectPartTimeJobPath(jobId);
		const response = await this.restClient.post<MediactResponse<{ id: number }>>(url, {
			headers: {
				[HeaderKeys.FACILITY_ID]: facilityId.toString(),
			},
			json: { reason },
		});
		return response.data;
	}

	static getJobsByDepartmentPath = () => `v2/backoffice/jobs/departments`;

	static updateJobPartTimePath = (departmentId: number, jobId: number) =>
		`v2/backoffice/jobs/departments/${departmentId}/${jobId}`;
	async updateJobPartTime(
		facilityId: number,
		departmentId: number,
		jobId: number,
		body: EditJobPayload,
	) {
		const url = JobService.updateJobPartTimePath(departmentId, jobId);
		const response = await this.restClient.patch<MediactResponse<{ id: number }>>(url, {
			headers: {
				[HeaderKeys.FACILITY_ID]: facilityId.toString(),
			},
			json: body,
		});
		return response.data;
	}

	async getJobsByDepartment(facilityId: number, query: JobListQuery) {
		const params = new URLSearchParams();
		if (query.departmentId) params.set("departmentId", query.departmentId.toString());
		if (query.month) params.set("month", query.month.toString());
		if (query.year) params.set("year", query.year.toString());
		if (query.page) params.set("page", query.page.toString());
		if (query.limit) params.set("limit", query.limit.toString());
		if (query.search) params.set("search", query.search);
		if (query.status) params.set("status", query.status);
		// jobType is FE-only (Phase 1) — BE ignores, so we don't send it
		if (query.sortBy) params.set("sortBy", query.sortBy);
		if (query.sortOrder) params.set("sortOrder", query.sortOrder);

		const url = `${JobService.getJobsByDepartmentPath()}?${params.toString()}`;
		const response = await this.restClient.get<MediactResponse<JobListPaginatedResponse>>(url, {
			headers: {
				[HeaderKeys.FACILITY_ID]: facilityId.toString(),
			},
		});
		return response.data;
	}

	static getPackagePartTimePath = (facilityPackageId: number) =>
		`v2/medimatch-backoffice/packages/part-time${facilityPackageId > 0 ? `/${facilityPackageId}` : ""}`;
	async getPackagePartTime(facilityId: number, facilityPackageId: number) {
		const url = JobService.getPackagePartTimePath(facilityPackageId);
		const response = await this.restClient.get<
			MediactResponse<GetMedimatchBackofficePartTimePackageDetailResponse>
		>(url, {
			headers: {
				[HeaderKeys.FACILITY_ID]: facilityId.toString(),
			},
		});
		return response.data;
	}

	static getDepartmentsDropdowPath = () => `v2/medimatch-backoffice/departments/dropdown-options`;
	async getDepartmentsDropdow(facilityId: number) {
		const url = JobService.getDepartmentsDropdowPath();
		const response = await this.restClient.get<MediactResponse<GetDepartmentDropdownResponse[]>>(
			url,
			{
				headers: {
					[HeaderKeys.FACILITY_ID]: facilityId.toString(),
				},
			},
		);
		return response.data;
	}

	static getShiftTypesDropdowPath = (departmentId: string) =>
		`v2/medimatch-backoffice/departments/${departmentId}/shift-types`;
	async getShiftTypesDropdow(facilityId: number, departmentId: string) {
		const url = JobService.getShiftTypesDropdowPath(departmentId);
		const response = await this.restClient.get<MediactResponse<GetShiftTypesDropdownResponse[]>>(
			url,
			{
				headers: {
					[HeaderKeys.FACILITY_ID]: facilityId.toString(),
				},
			},
		);
		return response.data;
	}

	static getPendingApprovalCountPath = () => `v2/medimatch-backoffice/job/pending-approval/count`;
	async getPendingApprovalCount(facilityId: number): Promise<{ count: number }> {
		const response = await this.restClient.get<MediactResponse<{ count: number }>>(
			JobService.getPendingApprovalCountPath(),
			{
				headers: {
					[HeaderKeys.FACILITY_ID]: facilityId.toString(),
				},
			},
		);
		return response.data;
	}

	static getPendingApprovalPath = () => `v2/medimatch-backoffice/job/pending-approval`;
	async getPendingApproval(
		facilityId: number,
		departmentId: number | undefined,
		page: number,
		limit: number,
		search?: string,
		startDate?: string,
		endDate?: string,
	) {
		const url =
			JobService.getPendingApprovalPath() +
			`?page=${page}&limit=${limit}${departmentId ? `&departmentId=${departmentId}` : ""}${search ? `&search=${search}` : ""}${
				startDate ? `&startDate=${startDate}` : ""
			}${endDate ? `&endDate=${endDate}` : ""}`;
		const response = await this.restClient.get<MediactResponse<GetPendingApprovalResponse>>(url, {
			headers: {
				[HeaderKeys.FACILITY_ID]: facilityId.toString(),
			},
		});
		return response.data;
	}

	static JobApplicantsPath = (jobId: number) => `v2/medimatch-backoffice/job/${jobId}/applies`;
	async getJobApplicants(facilityId: number, jobId: number, query: JobApplicantsQuery) {
		const params = new URLSearchParams();
		params.set("statusId", query.statusId.toString());
		if (query.specialityIds?.length) params.set("specialityIds", query.specialityIds.join(","));
		if (query.userLevels?.length) params.set("userLevels", query.userLevels.join(","));
		if (query.fitScoreMin !== undefined) params.set("fitScoreMin", query.fitScoreMin.toString());
		if (query.fitScoreMax !== undefined) params.set("fitScoreMax", query.fitScoreMax.toString());
		if (query.page) params.set("page", query.page.toString());
		if (query.limit) params.set("limit", query.limit.toString());

		const url = `${JobService.JobApplicantsPath(jobId)}?${params.toString()}`;
		const response = await this.restClient.get<MediactResponse<JobApplicantsResponse>>(url, {
			headers: {
				[HeaderKeys.FACILITY_ID]: facilityId.toString(),
			},
		});
		return response.data;
	}

	static JobApplicantDetailPath = (jobId: number, applyId: number) =>
		`v2/medimatch-backoffice/job/${jobId}/applies/${applyId}/detail`;
	async getJobApplicantDetail(facilityId: number, jobId: number, applyId: number) {
		const url = JobService.JobApplicantDetailPath(jobId, applyId);
		const response = await this.restClient.get<MediactResponse<ApplicationResponse>>(url, {
			headers: {
				[HeaderKeys.FACILITY_ID]: facilityId.toString(),
			},
		});
		return response.data;
	}

	static exportApplicantCVPath = (jobId: number, applyId: number) =>
		`v2/medimatch-backoffice/job/${jobId}/applies/${applyId}/export`;
	async exportApplicantCV(facilityId: number, jobId: number, applyId: number): Promise<ArrayBuffer> {
		const url = JobService.exportApplicantCVPath(jobId, applyId);
		return this.restClient.downloadPost(url, {
			headers: {
				[HeaderKeys.FACILITY_ID]: facilityId.toString(),
			},
		});
	}

	static hireApplicantPath = (jobId: number, applyId: number) =>
		`v2/medimatch-backoffice/job/${jobId}/applies/${applyId}/hire`;
	async hireApplicant(facilityId: number, jobId: number, applyId: number) {
		const url = JobService.hireApplicantPath(jobId, applyId);
		const response = await this.restClient.post<MediactResponse<{ id: number }>>(url, {
			headers: {
				[HeaderKeys.FACILITY_ID]: facilityId.toString(),
			},
		});
		return response.data;
	}

	// TR-006: Job Edit History endpoint ใหม่ที่ medimatch-backoffice prefix (wrap activity-log usecase)
	// BE คืน { status, message, data: { data: { items, total, page, limit } } } — ตามรูปแบบเดียวกับ getActivityLogs
	static getJobEditLogsPath = (jobId: number) => `v2/medimatch-backoffice/job/${jobId}/edit-logs`;
	async getJobEditLogs(facilityId: number, jobId: number, query?: { page?: number; limit?: number }) {
		const params = new URLSearchParams();
		if (query?.page) params.set("page", String(query.page));
		if (query?.limit) params.set("limit", String(query.limit));
		const qs = params.toString();
		const url = `${JobService.getJobEditLogsPath(jobId)}${qs ? `?${qs}` : ""}`;
		const response = await this.restClient.get<
			MediactResponse<{ data: JobEditLogsPaginatedResponse }>
		>(url, {
			headers: {
				[HeaderKeys.FACILITY_ID]: facilityId.toString(),
			},
		});
		return response.data.data;
	}
}

export interface JobEditLogItem {
	id: number;
	jobCode: string;
	department: string;
	performedBy: string;
	actionType: string;
	description: string;
	quotaUsed: number;
	createdAt: string;
	metadata: {
		changedFields: string[];
		before: Record<string, unknown>;
		after: Record<string, unknown>;
	} | null;
}

export interface JobEditLogsPaginatedResponse {
	items: JobEditLogItem[];
	total: number;
	page: number;
	limit: number;
}

export interface YearsExperience {
	label: string;
	value: string;
}

export interface JobListQuery {
	departmentId?: number;
	month?: number;
	year?: number;
	page?: number;
	limit?: number;
	search?: string;
	status?: string;
	sortBy?: string;
	sortOrder?: "asc" | "desc";
}

export interface JobListPaginatedResponse {
	data: JobListApiItem[];
	total: number;
	page: number;
	limit: number;
	totalPages: number;
}

export interface JobListApiItem {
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

export interface MedimatchBackofficePackagesDetailResponse {
	id: number;
	code: string;
	name: string;
	description: string;
	price: number;
	credits: number;
	validityMonths: number;
	type: PackageType;
	is_active: boolean;
	created_at: Date;
	updated_at: Date;
}

export interface GetMedimatchBackofficePartTimePackageDetailResponse {
	id: number;
	creditsTotal: number;
	creditsRemaining: number;
	status: string;
	activatedAt: Date;
	expiresAt: Date;
	createdAt: Date;
	allowedRoleIds: number[];
	package: MedimatchBackofficePackagesDetailResponse;
}

export interface GetDepartmentDropdownResponse {
	id: number;
	name: string;
}

export interface GetShiftTypesDropdownResponse {
	id: number;
	name: string;
	startTime: string;
	endTime: string;
	shortName: string;
	isActive: boolean;
	isDefault: boolean;
}

export interface DepartmentPendingApprovaQuery {
	page: number;
	limit: number;
	departmentId?: number;
	type?: PackageType;
	startDate?: string;
	endDate?: string;
}

export interface DepartmentPendingApprovalJobs {
	id: number;
	name: string;
}

export type JobPublishGroup = "hospital" | "part-time" | "system";

export interface CreatedByPendingApprovalJobs {
	id: number;
	firstName: string;
	lastName: string;
}

export interface PendingApprovalJobsResponse {
	id: number;
	unitType: string;
	department: DepartmentPendingApprovalJobs;
	title: string;
	requiredPositions: number;
	publishGroup: JobPublishGroup;
	createdAt: string;
	createdBy: CreatedByPendingApprovalJobs;
}

export interface GetPendingApprovalJobsResponseMeta {
	page: number;
	limit: number;
	total: number;
	totalPages: number;
}

export interface GetPendingApprovalResponse {
	data: PendingApprovalJobsResponse[];
	meta: GetPendingApprovalJobsResponseMeta;
}

export interface JobApplicantsQuery {
	statusId: number;
	specialityIds?: number[];
	userLevels?: number[];
	fitScoreMin?: number;
	fitScoreMax?: number;
	page?: number;
	limit?: number;
}

export interface JobApplicantsResponse {
	applies: Apply[];
	hiringPosition: HiringPosition;
	pagination: Pagination;
}

export interface Apply {
	applyId: number;
	userId: number;
	fullName: string;
	avatarUrl: string;
	userLevel: number;
	maxExperience: MaxExperience;
	fitScore: number;
	specialities: Speciality[];
	statusId: number;
	applyDate: string;
	hiredDate: string | null;
}

export interface MaxExperience {
	facilitySize: string;
	departmentName: string;
	years: number;
	months: number;
}

export interface Speciality {
	id: number;
	name: string;
	isVerified: boolean;
}

export interface HiringPosition {
	hired: number;
	max: number;
	pending: number;
}

export interface Pagination {
	page: number;
	limit: number;
	total: number;
}

export interface ApplicationResponse {
	applyId: number;
	statusId: number;
	job: Job;
	applicant: Applicant;
	match: Match;
	permissions: Permissions;
}

export interface Job {
	jobId: number;
	jobCode: string;
	title: string;
	statusId: number;
}

export interface Applicant {
	userId: number;
	fullName: string;
	nickName: string;
	avatarUrl: string;
	roleName: string;
	userLevel: number;
	gender: string;
	age: number;
	professionalLicenses: ProfessionalLicense[];
	contact: Contact | null;
	experiences: Experience[];
	specialities: Speciality[];
	educations: any[];
}

export interface ProfessionalLicense {
	name: string;
	isVerified: boolean;
	documentUrl: string;
}

export interface Contact {
	phone: string;
	email: string;
	address: string;
	lineId: string;
}

export interface Experience {
	facilityName: string;
	facilitySize: string | null;
	departmentName: string | null;
	positionName: string | null;
	unitWard: string | null;
	years: number;
	months: number;
}

export interface Match {
	fitScore: number;
	specialitiesMatched: number[];
	experienceMatched: boolean;
}

export interface Permissions {
	canHire: boolean;
	canExport: boolean;
}
