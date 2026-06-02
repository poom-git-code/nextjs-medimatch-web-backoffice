import { FacilityPackageStatus, PackageLogsActionType, PackageType } from "@shared/types/packageType";
import { HeaderKeys, MediactResponse, MediactRestClient } from "./_restClient/medimatchRestClient";

export class PackageLogService {
	constructor(private readonly restClient: MediactRestClient) {}

	static getDepartmentDrownPath = () => "v2/medimatch-backoffice/departments/dropdown-options";
	async getDepartmentDrown(facilityId: number) {
		const url = PackageLogService.getDepartmentDrownPath();
		const response = await this.restClient.get<MediactResponse<DepartmentDrown[]>>(url, {
			headers: {
				[HeaderKeys.FACILITY_ID]: facilityId.toString(),
			},
		});
		return response.data;
	}

	static getPackageLogsUserPath = () => `v2/medimatch-backoffice/packages/logs`;
	async getPackageLogsUser(
		query: PackageLogsUserQuery,
		facilityId: number,
		searchPackage?: string,
	) {
		const params = new URLSearchParams({
			page: String(query.page),
			limit: String(query.limit),
		});
		if (Number(query.departmentId) > 0) params.append("departmentId", String(query.departmentId));
		if (query.type) params.append("type", query.type);
		if (searchPackage) params.append("packageName", searchPackage);
		if (query.facilityPackageStatus) params.append("facilityPackageStatus", query.facilityPackageStatus);

		const url = `${PackageLogService.getPackageLogsUserPath()}?${params.toString()}`;
		const response = await this.restClient.get<MediactResponse<GetPackageLogsWrappedResponse>>(
			url,
			{
				headers: {
					[HeaderKeys.FACILITY_ID]: facilityId.toString(),
				},
			},
		);
		return response.data;
	}
}

export interface DepartmentDrown {
	id: number;
	name: string;
}

export interface PackageLogsUserQuery {
	page: number;
	limit: number;
	departmentId?: number;
	type?: PackageType;
	facilityPackageStatus?: FacilityPackageStatus;
}

export interface PagedPaginationResponse {
	page: number;
	limit: number;
	total: number;
	totalPages: number;
}

export interface GetPackageLogsResponse {
	id: number;
	jobId: number;
	jobCode?: string;
	jobTitle: string;
	departmentName: string;
	actionType: PackageLogsActionType;
	packageName: string;
	packageType: PackageType;
	creditsAmount: number;
	creditsBalance: number;
	createdBy: string;
	createdAt: string;
}

export interface GetPackageLogsWrappedResponse extends PagedPaginationResponse {
	data: GetPackageLogsResponse[];
}
