"use client";

import { useServices } from "@hooks/useServices";
import { Rolesccupation } from "@services/masterDataService";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export const MASTER_DATA_QUERY_KEY = ["roles-admin"];

export const useRolesOccupationQuery = () => {
	const { i18n } = useTranslation();
	const { masterDataService } = useServices();

	const query = useQuery({
		queryKey: [...MASTER_DATA_QUERY_KEY, i18n.language],
		queryFn: async () => masterDataService.getRolesOccupation(),
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	const data = useMemo<Rolesccupation[] | []>(() => {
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
