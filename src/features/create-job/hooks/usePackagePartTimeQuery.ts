"use client";

import { useServices } from "@hooks/useServices";
import { GetMedimatchBackofficePartTimePackageDetailResponse } from "@services/jobService";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export const MEDIMATCH_BACKOFFICE_QUERY_KEY = ["package-part-time"];

export const usePackagePartTimeQuery = (facilityId: number, facilityPackageId: number, enabled: boolean) => {
	const { i18n } = useTranslation();
	const { jobService } = useServices();

	const query = useQuery({
		queryKey: [...MEDIMATCH_BACKOFFICE_QUERY_KEY, i18n.language, facilityId, facilityPackageId],
		queryFn: async () => jobService.getPackagePartTime(facilityId, facilityPackageId),
		enabled: enabled,
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	const data = useMemo<GetMedimatchBackofficePartTimePackageDetailResponse | null>(() => {
		if (!query.data) return null;

		return query.data;
	}, [query.data]);

	return {
		// state
		data,
		isLoading: query.isFetching,
		error: query.error,
		// actions
		refetch: query.refetch,
	};
};
