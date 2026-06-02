"use client";

import { Option } from "@components/shared/ActionSelect";
import { useServices } from "@hooks/useServices";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export const MASTER_DATA_QUERY_KEY = ["roles-occupation-create"];

export const useRolesOccupationCreateQuery = () => {
	const { i18n } = useTranslation();
	const { masterDataService } = useServices();

	const query = useQuery({
		queryKey: [...MASTER_DATA_QUERY_KEY, i18n.language],
		queryFn: async () => masterDataService.getRolesOccupation(),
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
