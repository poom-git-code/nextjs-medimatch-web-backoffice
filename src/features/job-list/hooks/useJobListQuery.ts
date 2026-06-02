import { useServices } from "@hooks/useServices";
import { JobListApiItem, JobListQuery } from "@services/jobService";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export const JOB_LIST_QUERY_KEY = ["job-list"];

export const useJobListQuery = (facilityId: number, query: JobListQuery) => {
    const { i18n } = useTranslation();
    const { jobService } = useServices();

    const queryResult = useQuery({
        queryKey: [...JOB_LIST_QUERY_KEY, i18n.language, facilityId, query],
        queryFn: async () =>
            jobService.getJobsByDepartment(facilityId, query),
        enabled: Boolean(facilityId > 0),
        refetchInterval: 0,
        refetchOnMount: false,
        refetchOnWindowFocus: false,
    });

    const data = useMemo<JobListApiItem[] | null>(() => {
        if (!queryResult.data) return null;
        return queryResult.data.data;
    }, [queryResult.data]);

    const pagination = useMemo(() => {
        if (!queryResult.data) return { total: 0, page: 1, limit: 10, totalPages: 0 };
        const { total, page, limit, totalPages } = queryResult.data;
        return { total, page, limit, totalPages };
    }, [queryResult.data]);

    return {
        data,
        pagination,
        isLoading: queryResult.isFetching,
        isError: queryResult.isError,
        error: queryResult.error,
        refetch: queryResult.refetch,
    };
};
