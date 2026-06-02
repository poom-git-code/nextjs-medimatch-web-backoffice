"use client";

import { useServices } from "@hooks/useServices";
import { GetPackageLogsWrappedResponse, PackageLogsUserQuery } from "@services/packageLogService";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export const BACKOFFICE_QUERY_KEY = ["package-log"];

export const usePackageLogQuery = (
	item: PackageLogsUserQuery,
	facilityId: number,
	searchPackage: string,
) => {
	const { i18n } = useTranslation();
	const { packageLogService } = useServices();

	const query = useQuery({
		queryKey: [...BACKOFFICE_QUERY_KEY, i18n.language, item, facilityId, searchPackage],
		queryFn: async () => packageLogService.getPackageLogsUser(item, facilityId, searchPackage),
		enabled: Boolean(facilityId > 0),
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	const data = useMemo<GetPackageLogsWrappedResponse>(
		() => query.data ?? { data: [], page: 1, limit: 10, total: 10, totalPages: 1 },
		[query.data],
	);

	return {
		data,
		isLoading: query.isFetching,
		error: query.error,
		refetch: query.refetch,
	};
};
