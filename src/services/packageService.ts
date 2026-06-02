import { PackageType } from "@shared/types/packageType";
import { HeaderKeys, MediactResponse, MediactRestClient } from "./_restClient/medimatchRestClient";

export class PackageService {
	constructor(private readonly restClient: MediactRestClient) {}

	static getFacilityPackagesAvailablePath = () =>
		"v2/medimatch-backoffice/facility/packages/available";
	async getPackagesAvailable(facilityId: number, type?: PackageType) {
		const url =
			PackageService.getFacilityPackagesAvailablePath() + (type ? `?type=${type}` : "");
		const response = await this.restClient.get<MediactResponse<PackagesAvailableResponse>>(url, {
			headers: {
				[HeaderKeys.FACILITY_ID]: facilityId.toString(),
			},
		});
		return response.data;
	}
}

export interface PackagesAvailableResponse {
	data: PackagesAvailable[];
}

export interface PackagesAvailable {
	id: number;
	creditsTotal: number;
	creditsUsed: number;
	creditsRemaining: number;
	activatedAt: string;
	expiresAt: string;
	package: PackageInfo;
}

export interface PackageInfo {
	id: number;
	code: string;
	name: string;
	credits: number;
	type: "FULLTIME" | "PARTTIME";
	cvLimits: CvLimits[];
}

export interface CvLimits {
	roleId: number;
	cvLimit: number;
}
