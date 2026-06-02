"use client";

import { useServices } from "@hooks/useServices";
import { useQuery } from "@tanstack/react-query";

export const PENDING_APPROVAL_COUNT_QUERY_KEY = ["pending-approval-count"];

const REFETCH_INTERVAL_MS = 60 * 1000; // 1 minute

export const usePendingApprovalCountQuery = (facilityId: number, enabled = true) => {
	const { jobService } = useServices();

	const query = useQuery({
		queryKey: [...PENDING_APPROVAL_COUNT_QUERY_KEY, facilityId],
		queryFn: () => jobService.getPendingApprovalCount(facilityId),
		enabled: enabled && facilityId > 0,
		refetchInterval: REFETCH_INTERVAL_MS,
		refetchIntervalInBackground: false,
		refetchOnWindowFocus: true,
		staleTime: REFETCH_INTERVAL_MS,
	});

	return {
		count: query.data?.count ?? 0,
		isLoading: query.isLoading,
		error: query.error,
		refetch: query.refetch,
	};
};
