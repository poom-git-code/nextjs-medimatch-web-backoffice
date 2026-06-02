"use client";

import { useServices } from "@hooks/useServices";
import { DepartmentPendingApprovaQuery, GetPendingApprovalResponse, PendingApprovalJobsResponse } from "@services/jobService";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export const BACKOFFICE_QUERY_KEY = ["pending-requests"];

export const usePendingRequequestsQuery = (
	item: DepartmentPendingApprovaQuery,
	facilityId: number,
	searchJob: string,
) => {
	const { i18n } = useTranslation();
	const { jobService } = useServices();

	const query = useQuery({
		queryKey: [...BACKOFFICE_QUERY_KEY, i18n.language, item, facilityId, searchJob],
		queryFn: async () =>
			jobService.getPendingApproval(
				facilityId,
				item.departmentId,
				item.page,
				item.limit,
				searchJob,
                item.startDate,
                item.endDate,
			),
		enabled: Boolean(facilityId > 0),
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	const data = useMemo<GetPendingApprovalResponse | {}>(() => {
		if (!query.data) return {};

		const rawData = query.data.data;
		const normalizedData = Array.isArray(rawData) ? rawData : Object.values(rawData || {});

		return {
			data: normalizedData as PendingApprovalJobsResponse[],
			meta: query.data.meta,
		};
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
