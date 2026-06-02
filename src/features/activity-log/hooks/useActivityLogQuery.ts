import { useServices } from "@hooks/useServices";
import { ActivityLogQuery } from "@services/activityLogService";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { ActivityLogItem } from "../types";

export const ACTIVITY_LOG_QUERY_KEY = ["activity-log"];

export const useActivityLogQuery = (facilityId: number, query: ActivityLogQuery) => {
  const { activityLogService } = useServices();

  const queryResult = useQuery({
    queryKey: [...ACTIVITY_LOG_QUERY_KEY, facilityId, query],
    queryFn: () => activityLogService.getActivityLogs(facilityId, query),
    enabled: Boolean(facilityId > 0),
    refetchInterval: 0,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });

  const data = useMemo<ActivityLogItem[] | null>(() => {
    if (!queryResult.data) return null;
    return queryResult.data.items;
  }, [queryResult.data]);

  const pagination = useMemo(() => {
    if (!queryResult.data) return { total: 0, page: 1, limit: 10, totalPages: 0 };
    const { total, page, limit } = queryResult.data;
    return { total, page, limit, totalPages: Math.ceil(total / limit) };
  }, [queryResult.data]);

  return {
    data,
    pagination,
    isLoading: queryResult.isFetching,
    isError: queryResult.isError,
    refetch: queryResult.refetch,
  };
};

export { toApiDate } from "@libs/utils/date";
