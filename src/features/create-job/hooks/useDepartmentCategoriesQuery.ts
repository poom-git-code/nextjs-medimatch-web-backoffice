"use client";

import { Option } from "@components/shared/ActionSelect";
import { useServices } from "@hooks/useServices";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export const DEPARTMENT_CATEGORIES_QUERY_KEY = ["department-categories"];

export const useDepartmentCategoriesQuery = (roleId: string) => {
	const { i18n } = useTranslation();
	const { masterDataService } = useServices();

	const query = useQuery({
		queryKey: [...DEPARTMENT_CATEGORIES_QUERY_KEY, i18n.language, roleId],
		queryFn: async () => masterDataService.getDepartmentCategories(Number(roleId)),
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
