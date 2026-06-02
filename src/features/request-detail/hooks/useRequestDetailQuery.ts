import { useServices } from "@hooks/useServices";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { JobDtail } from "../types";

export const REQUEST_DETAIL_QUERY_KEY = ["request-detail"];

export const useRequestDetailQuery = (facilityId: number, jobId: number) => {
	const { i18n } = useTranslation();
	const { jobService } = useServices();

	const query = useQuery({
		queryKey: [...REQUEST_DETAIL_QUERY_KEY, i18n.language, facilityId, jobId],
		queryFn: async () => jobService.getPartTimeJobDetail(facilityId, jobId),
		enabled: Boolean(facilityId > 0 && jobId > 0),
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	const data = useMemo<JobDtail | null>(() => {
		if (!query.data) return null;

		return query.data;
	}, [query.data]);

	return {
		data,
		isLoading: query.isFetching,
		error: query.error,
		refetch: query.refetch,
	};
};
