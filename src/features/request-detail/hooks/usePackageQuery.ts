import { useServices } from "@hooks/useServices";
import { PackagesAvailableResponse } from "@services/packageService";
import { PackageType } from "@shared/types/packageType";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export const PACKAGE_QUERY_KEY = ["packages-available-list"];

export const usePackageQuery = (facilityId: number, package_type: PackageType, enabled = true) => {
	const { i18n } = useTranslation();
	const { packageService } = useServices();

	const query = useQuery({
		queryKey: [...PACKAGE_QUERY_KEY, i18n.language],
		queryFn: async () => packageService.getPackagesAvailable(facilityId, package_type),
		enabled: enabled && facilityId > 0,
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	const data = useMemo<PackagesAvailableResponse>(() => {
		if (!query.data)
			return {
				data: [],
			};

		return query.data;
	}, [query.data]);

	return {
		data,
		isLoading: query.isFetching,
		error: query.error,
		refetch: query.refetch,
	};
};
