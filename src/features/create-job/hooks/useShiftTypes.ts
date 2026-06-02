"use client";

import { Option } from "@components/shared/ActionSelect";
import { useServices } from "@hooks/useServices";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export const MEDIMATCH_BACKOFFICE_QUERY_KEY = ["shift-types-dropdown"];

export const useShiftTypesDropdownQuery = (facilityId: number, departmentId: string) => {
	const { i18n } = useTranslation();
	const { jobService } = useServices();

	const query = useQuery({
		queryKey: [...MEDIMATCH_BACKOFFICE_QUERY_KEY, i18n.language, departmentId, facilityId],
		queryFn: async () => jobService.getShiftTypesDropdow(facilityId, departmentId),
		enabled: Boolean(departmentId !== ''),
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	const data = useMemo<Option[]>(() => {
		if (!query.data) return [];

		const dropDown = query.data.filter((e)=>!e.isDefault).map((item) => {
			return { label: [item.shortName,item.name].join(' - '), value: String(item.id), ...item };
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
