"use client";

import { Option } from "@components/shared/ActionSelect";
import { useServices } from "@hooks/useServices";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export const MASTER_DATA_QUERY_KEY = ["years-experience"];

export const useYearsExperienceQuery = () => {
	const { i18n } = useTranslation();
	const { jobService } = useServices();

	const query = useQuery({
		queryKey: [...MASTER_DATA_QUERY_KEY, i18n.language],
		queryFn: async () => jobService.getYearsExperience(),
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	const data = useMemo<Option[]>(() => {
		if (!query.data) return [];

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
