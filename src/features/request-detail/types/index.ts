export interface SubSpecialty {
	id: number;
	name: string;
}

export interface Specialties {
	id: number;
	name: string;
	subSpecialties: SubSpecialty[];
}

export interface JobDtail {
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
	specialtyId: number[];
	specialtyName: string[];
	subSpecialtyId: number[];
	subSpecialtyName: string[];
	candidateLevels: any[];
	publishGroup: string;
	publishGroupName: string;
	switchToNextAudience: boolean;
	publishGroupIntervalMin: number;
	facilityPackageId: number | null;
	scheduleStartDate: string;
	scheduleStartTime: string;
	scheduleExpireDate: string;
	scheduleExpireTime: string;
	unitType: string;
	unit: string;
	subUnit: any[];
	closingConditions: string;
};
