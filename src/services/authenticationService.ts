import { MediactResponse } from "./_restClient/medimatchRestClient";
import { RestClient } from "./_restClient/restClient";

export class AuthenticationService {
	constructor(private readonly restClient: RestClient) {}

	static mePath = `v2/medimatch-backoffice/auth/me`;
	async me(): Promise<MeResponse> {
		const response = await this.restClient.get<MediactResponse<MeResponse>>(
			AuthenticationService.mePath,
		);
		return response.data;
	}
}

export type MeResponse = {
	userId: number;
	facilityId?: number;
	facilityName?: string;
	firstname: string;
	lastname: string;
	username: string;
	email: string;
	profileImage: string;
	role: {
		id: number;
		name: string;
	};
	productAccess: string[];
};
