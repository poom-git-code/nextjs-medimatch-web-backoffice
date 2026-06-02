"use client";

import { Option } from "@components/shared/ActionSelect";
import { useServices } from "@hooks/useServices";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export const SPECIALTIES_QUERY_KEY = ["specialties"];

export const useSpecialtiesQuery = (roleId: string) => {
	const { i18n } = useTranslation();
	const { masterDataService } = useServices();

	const query = useQuery({
		queryKey: [...SPECIALTIES_QUERY_KEY, i18n.language, roleId],
		queryFn: async () => masterDataService.getSpecialties(Number(roleId)),
		enabled: Boolean(roleId),
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	const data = useMemo<Option[]>(() => {
		if (!query.data) return [];
		return query.data.map((item) => ({ label: item.name, value: String(item.id) }));
	}, [query.data]);

	return {
		data,
		isLoading: query.isFetching,
		error: query.error,
	};
};
