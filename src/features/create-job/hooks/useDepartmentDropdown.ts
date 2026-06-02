"use client";

import { Option } from "@components/shared/ActionSelect";
import { useServices } from "@hooks/useServices";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export const MEDIMATCH_BACKOFFICE_QUERY_KEY = ["department-dropdown"];

export const useDepartmentDropdownQuery = (facilityId: number) => {
	const { i18n } = useTranslation();
	const { jobService } = useServices();

	const query = useQuery({
		queryKey: [...MEDIMATCH_BACKOFFICE_QUERY_KEY, i18n.language, facilityId],
		queryFn: async () => jobService.getDepartmentsDropdow(facilityId),
        enabled: Boolean(facilityId),
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	const data = useMemo<Option[]>(() => {
		if (!query.data) return [];

		const dropDown = query.data.map((item) => {
			return { label: item.name, value: String(item.id) };
		});

		return dropDown;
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
