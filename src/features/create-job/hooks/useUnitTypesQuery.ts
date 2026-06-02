"use client";

import { Option } from "@components/shared/ActionSelect";
import { useServices } from "@hooks/useServices";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export const UNIT_TYPES_QUERY_KEY = ["unit-types"];

export const useUnitTypesQuery = () => {
	const { i18n } = useTranslation();
	const { masterDataService } = useServices();

	const query = useQuery({
		queryKey: [...UNIT_TYPES_QUERY_KEY, i18n.language],
		queryFn: async () => masterDataService.getUnitTypes(),
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	const data = useMemo<Option[]>(() => {
		if (!query.data) return [];
		return query.data.map((item) => ({ label: item.label, value: item.value }));
	}, [query.data]);

	return {
		data,
		isLoading: query.isFetching,
		error: query.error,
	};
};
