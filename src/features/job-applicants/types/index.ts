export type ApplicantStatus = "pending" | "hired";

export interface MaxExperience {
	hospitalType: string;
	department: string;
	experienceYears: number | null;
	experienceMonths: number | null;
}

export interface Applicant {
	id: number;
	name: string;
	avatarUrl: string;
	level: number;
	rating: number;
	reviewCount: number;
	maxExperience: MaxExperience;
	fitScore: number;
	specialties: string[];
	status: ApplicantStatus;
}

export interface FilterValues {
	specialityIds?: number[];
	userLevels?: number[];
	fitScoreMin?: number;
	fitScoreMax?: number;
	page?: number;
	limit?: number;
}
