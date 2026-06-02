export type ApplicantDetailStatus = "pending" | "hired";

export interface Experience {
	hospitalName: string;
	duration: string;
	role: string;
	department: string;
}

export interface Specialty {
	name: string;
	verified: boolean;
}

export interface Education {
	courseName: string;
	startDate: string;
	endDate: string;
	institution: string;
}

export interface ApplicantDetail {
	id: number;
	name: string;
	status: ApplicantDetailStatus;
	role: string;
	profileImage?: string;
	level: number;
	fitScore: number;
	matchingCriteria: string[];
	rating: number;
	reviewCount: number;
	gender: string;
	age: number;
	nickname: string;
	professionalLicenses: {
		name: string;
		verified: boolean;
	}[];
	contactInfo: {
		address: string;
		email: string;
		lineId: string;
		phone: string;
	} | null;
	experiences: Experience[];
	specialties: Specialty[];
	educations: Education[];
	canHire: boolean;
	canExport: boolean;
}
