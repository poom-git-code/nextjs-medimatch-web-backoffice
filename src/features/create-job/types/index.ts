const WageTypeOptions = [
	{ value: "per_hour", label: "Per Hour" },
	{ value: "per_day", label: "Per Day" },
];

const CurrencyOptions = [{ value: "THB", label: "THB" }];

const MinutesOptions = [
	{ value: "15", label: "15" },
	{ value: "30", label: "30" },
	{ value: "45", label: "45" },
	{ value: "60", label: "60" },
];

export { WageTypeOptions, CurrencyOptions, MinutesOptions };

export type wageType =  "per_hour" | "per_day";
// ค่าตรงกับ Prisma TS enum JobPublishGroup (ใช้ underscore) — Prisma map → DB 'part-time' / 'former-worker' ให้เอง
// 'former_worker' ไม่อยู่ใน type นี้เพราะ user เลือกจาก web ไม่ได้ — เกิดจาก auto-switch ของ jobs-service เท่านั้น
export type publishGroupType = "hospital" | "system" | "part_time";

export interface BodyCreateJobPartTime {
	title: string;
	description: string;
	requiredPositions: number;
	shiftTypeId: number;
	workDate: string;
	startTime: string;
	endTime: string;
	minWage: number;
	maxWage: number;
	currency: string;
	wageType: wageType;
	hideCompensation?: boolean;
	roleId: number;
	minExperienceYear: number;
	maxExperienceYear: number;
	specialtyIds: number[];
	subSpecialties?: { id: number; specialtyId: number }[];
	units?: { categoryMasterId: number; subCategoryMasterId?: number }[];
	unitType?: string;
	candidateLevels: number[];
	publishGroup: publishGroupType;
	switchToNextAudience?: boolean;
	publishGroupIntervalMin: number;
	facilityPackageId: number | null;
	isSchedule: boolean;
	scheduleStartDate: string;
	scheduleStartTime: string;
}

export interface CreateJobPartTime {
	facilityId: number;
	departmentId: number;
	body: BodyCreateJobPartTime;
}
