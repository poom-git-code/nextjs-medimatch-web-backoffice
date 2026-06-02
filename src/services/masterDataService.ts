import { MediactResponse, MediactRestClient } from "./_restClient/medimatchRestClient";

export class MasterDataService {
	constructor(private readonly restClient: MediactRestClient) {}

	static getRolesOccupationPath = () => "v2/master-data/role-occupation";
	async getRolesOccupation() {
		const url = MasterDataService.getRolesOccupationPath();
		const response = await this.restClient.get<MediactResponse<Rolesccupation[]>>(url, {});
		return response.data;
	}

	static getSpecialtiesPath = (roleId: number) => `v2/master-data/specialty?roleId=${roleId}`;
	async getSpecialties(roleId: number) {
		const url = MasterDataService.getSpecialtiesPath(roleId);
		const response = await this.restClient.get<MediactResponse<SpecialtyItem[]>>(url);
		return response.data;
	}

	static getSubSpecialtiesPath = (specialtyIds: number[]) =>
		`v2/master-data/sub-specialty?specialtyIds=${specialtyIds.join(",")}`;
	async getSubSpecialties(specialtyIds: number[]) {
		const url = MasterDataService.getSubSpecialtiesPath(specialtyIds);
		const response = await this.restClient.get<MediactResponse<SubSpecialtyItem[]>>(url);
		return response.data;
	}

	static getUnitTypesPath = () => "v2/master-data/unit-types";
	async getUnitTypes() {
		const url = MasterDataService.getUnitTypesPath();
		const response = await this.restClient.get<MediactResponse<UnitType[]>>(url);
		return response.data;
	}

	static getDepartmentCategoriesPath = (roleId: number) =>
		`v2/master-data/department-categories?roleId=${roleId}`;
	async getDepartmentCategories(roleId: number) {
		const url = MasterDataService.getDepartmentCategoriesPath(roleId);
		const response = await this.restClient.get<MediactResponse<DepartmentCategory[]>>(url);
		return response.data;
	}

	static getDepartmentSubCategoriesPath = (categoryId: number) =>
		`v2/master-data/department-sub-categories?categoryId=${categoryId}`;
	async getDepartmentSubCategories(categoryId: number) {
		const url = MasterDataService.getDepartmentSubCategoriesPath(categoryId);
		const response = await this.restClient.get<MediactResponse<DepartmentSubCategory[]>>(url);
		return response.data;
	}
}

export interface Rolesccupation {
	id: number;
	name: string;
}

export interface SpecialtyItem {
	id: number;
	name: string;
}

export interface SubSpecialtyItem {
	id: number;
	certificationId: number;
	name: string;
}

export interface UnitType {
	value: string;
	label: string;
}

export interface DepartmentCategory {
	id: number;
	name: string;
}

export interface DepartmentSubCategory {
	id: number;
	name: string;
}
