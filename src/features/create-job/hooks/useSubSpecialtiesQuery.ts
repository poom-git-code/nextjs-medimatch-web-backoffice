"use client";

import { Option } from "@components/shared/ActionSelect";
import { useServices } from "@hooks/useServices";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export const SUB_SPECIALTIES_QUERY_KEY = ["sub-specialties"];

export const useSubSpecialtiesQuery = (specialtyIds: number[]) => {
	const { i18n } = useTranslation();
	const { masterDataService } = useServices();

	const query = useQuery({
		queryKey: [...SUB_SPECIALTIES_QUERY_KEY, i18n.language, ...specialtyIds],
		queryFn: async () => masterDataService.getSubSpecialties(specialtyIds),
		enabled: specialtyIds.length > 0,
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	const data = useMemo<Option[]>(() => {
		return (query.data ?? []).map((item) => ({
			label: item.name,
			value: String(item.id),
			certificationId: item.certificationId,
		}));
	}, [query.data]);

	return { data, isLoading: query.isFetching };
};
