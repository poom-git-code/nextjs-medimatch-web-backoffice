export interface EditJobPayload {
	requirements: {
		minWage: number;
		maxWage: number;
		currency: string;
		wageType: string;
		hideCompensation: boolean;
	};
	candidateLevels: number[];
}

export interface EditJobPartTime {
	facilityId: number;
	departmentId: number;
	jobId: number;
	body: EditJobPayload;
}
