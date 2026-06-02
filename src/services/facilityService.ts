import { FacilityPackageStatus, PackageType } from "@shared/types/packageType";
import { HeaderKeys, MediactRestClient } from "./_restClient/medimatchRestClient";

export class FacilityService {
	constructor(private readonly restClient: MediactRestClient) {}

	static exportCsvFilePath = () => `v2/medimatch-backoffice/facility/packages/logs/export`;
	async exportCsvFile(
		query: PackageLogsUserExportCsvQuery,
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

		const url = `${FacilityService.exportCsvFilePath()}?${params.toString()}`;
		const response = await this.restClient.download(url, {
			headers: {
				[HeaderKeys.FACILITY_ID]: facilityId.toString(),
			},
		});

		return response;
	}
}

export interface PackageLogsUserExportCsvQuery {
	page: number;
	limit: number;
	departmentId?: number;
	type?: PackageType;
	facilityPackageStatus?: FacilityPackageStatus;
}
