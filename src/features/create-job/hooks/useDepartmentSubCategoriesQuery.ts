"use client";

import { Option } from "@components/shared/ActionSelect";
import { useServices } from "@hooks/useServices";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export const DEPARTMENT_SUB_CATEGORIES_QUERY_KEY = ["department-sub-categories"];

export const useDepartmentSubCategoriesQuery = (categoryId: string) => {
	const { i18n } = useTranslation();
	const { masterDataService } = useServices();

	const query = useQuery({
		queryKey: [...DEPARTMENT_SUB_CATEGORIES_QUERY_KEY, i18n.language, categoryId],
		queryFn: async () => masterDataService.getDepartmentSubCategories(Number(categoryId)),
		enabled: Boolean(categoryId),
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
