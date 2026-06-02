"use client";

import { useServices } from "@hooks/useServices";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

export const BACKOFFICE_QUERY_KEY = ["department-drown"];

export const useDepartmentDrownQuery = (facilityId: number) => {
	const { i18n } = useTranslation();
	const { packageLogService } = useServices();

	const query = useQuery({
		queryKey: [...BACKOFFICE_QUERY_KEY, i18n.language, facilityId],
		queryFn: async () => packageLogService.getDepartmentDrown(facilityId),
		enabled: Boolean(facilityId > 0),
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	return {
		data: query.data ?? [],
		isLoading: query.isFetching,
		error: query.error,
		refetch: query.refetch,
	};
};
