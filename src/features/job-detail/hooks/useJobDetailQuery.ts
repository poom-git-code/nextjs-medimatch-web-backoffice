import { useServices } from "@hooks/useServices";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { JobDetail } from "../types";

export const JOB_DETAIL_QUERY_KEY = ["job-detail"];

export const useJobDetailQuery = (facilityId: number, jobId: number) => {
	const { i18n } = useTranslation();
	const { jobService } = useServices();

	const query = useQuery({
		queryKey: [...JOB_DETAIL_QUERY_KEY, i18n.language, facilityId, jobId],
		queryFn: async () => jobService.getPartTimeJobDetail(facilityId, jobId),
		enabled: Boolean(facilityId > 0 && jobId > 0),
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	const data = useMemo<JobDetail | null>(() => {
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
