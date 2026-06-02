"use client";
import React from "react";
import { AuthenticationService } from "@services/authenticationService";
import useFactoryRef from "@libs/hooks/useFactoryRef";
import { MediactRestClient } from "../services/_restClient/medimatchRestClient";
import { env } from "@config/env";
import { PackageService } from "@services/packageService";
import { MasterDataService } from "@services/masterDataService";
import { PackageLogService } from "@services/packageLogService";
import { JobService } from "@services/jobService";
import { FacilityService } from "@services/facilityService";
import { ActivityLogService } from "@services/activityLogService";

export type ServicesProvider = {
	authenticationService: AuthenticationService;
	packageService: PackageService;
	masterDataService: MasterDataService;
	packageLogService: PackageLogService;
	jobService: JobService;
	facilityService: FacilityService;
	activityLogService: ActivityLogService;
};

export const ServicesProviderContext = React.createContext<ServicesProvider | null>(null);

export const ServicesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const restClient = useFactoryRef(() => new MediactRestClient(env.apiBaseUrl));
	const packageService = useFactoryRef(() => new PackageService(restClient));
	const masterDataService = useFactoryRef(() => new MasterDataService(restClient));
	const packageLogService = useFactoryRef(() => new PackageLogService(restClient));
	const jobService = useFactoryRef(() => new JobService(restClient));
	const facilityService = useFactoryRef(() => new FacilityService(restClient));
	const activityLogService = useFactoryRef(() => new ActivityLogService(restClient));

	const authenticationService = useFactoryRef(() => new AuthenticationService(restClient));
	return (
		<ServicesProviderContext.Provider
			value={{
				authenticationService,
				packageService,
				masterDataService,
				packageLogService,
				jobService,
				facilityService,
				activityLogService,
			}}
		>
			{children}
		</ServicesProviderContext.Provider>
	);
};
