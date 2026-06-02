export type JobDetailMode = "pending" | "view";

export interface SubSpecialty {
	id: number;
	name: string;
}

export interface Specialties {
	id: number;
	name: string;
	subSpecialties: SubSpecialty[];
}

export interface JobDetail {
	id: number;
	jobCode: string | null;
	title: string;
	description: string;
	status: string;
	workDate: string;
	startTime: string;
	endTime: string;
	minWage: number;
	maxWage: number;
	currency: string;
	wageType: string;
	hideCompensation: boolean;
	requiredPositions: number;
	publishGroup: string;
	switchToNextAudience: boolean;
	publishGroupIntervalMin: number;
	isSchedule: boolean;
	scheduleStartAt: string;
	scheduleExpireAt: string;
	closeType: string;
	facilityPackageId: number;
	createdAt: number;
	department: {
		id: number;
		name: string;
		unitType: string;
	};
	workingUnit: string;
	shiftType: { id: number; name: string };
	role: { id: number; name: string };
	workExperiences: string;
	specialties: Specialties[];
	candidateLevels: number[];
	createdBy: {
		id: number;
		firstName: string;
		lastName: string;
	};
	approvedBy: {
		id: number;
		firstName: string | null;
		lastName: string | null;
	} | null;
	rejectionReason: string | null;
	originalPublishGroup: string | null;
	totalApplicants: number;
	minExperienceYear: number;
	maxExperienceYear: number;
}

export type JobStatusKey =
	| "pending"
	| "open"
	| "closed"
	| "cancelled"
	| "expired"
	| "rejected"
	| "pending_approval"
	| "pending_schedule";

export const EDITABLE_STATUSES: ReadonlyArray<JobStatusKey> = ["open", "pending_schedule"];

export const isEditableStatus = (status: string | undefined | null): boolean =>
	!!status && EDITABLE_STATUSES.includes(status.toLowerCase() as JobStatusKey);

export type DialogValues = {
	department: string;
	departmentName: string;
	title: string;
	description: string;
	requiredPositions: string;
	shiftType: string;
	workDate: string;
	startTime: string;
	endTime: string;
	minWage: string;
	maxWage: string;
	currency: string;
	wageType: string;
	hideCompensation: boolean;
	roleId: string;
	roleName: string;
	yearsExperience: string;
	specialties: { id: number; name: string }[];
	subSpecialties: { id: number; name: string; certificationId: number }[];
	candidateLevels: any[];
	publishGroup: string;
	publishGroupName: string;
	originalPublishGroup: string | null;
	originalPublishGroupName: string | null;
	switchToNextAudience: boolean;
	publishGroupIntervalMin: number;
	facilityPackageId: number | null;
	scheduleStartDate: string;
	scheduleStartTime: string;
	scheduleExpireDate: string;
	scheduleExpireTime: string;
	unitType: string;
	unit: string;
	unitName: string;
	subUnit: any[];
	subUnitObjects: { id: string; name: string }[];
	closingConditions: string;
	minExperienceYear: number;
	maxExperienceYear: number;
	isSchedule: boolean;
};
