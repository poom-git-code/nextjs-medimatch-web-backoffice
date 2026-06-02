"use client";

import { useServices } from "@hooks/useServices";
import { PackagesAvailable } from "@services/packageService";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export const PACKAGE_QUERY_KEY = ["purchase-package"];

export const usePackagesAvailableQuery = (facilityId: number) => {
	const { i18n } = useTranslation();
	const { packageService } = useServices();

	const query = useQuery({
		queryKey: [...PACKAGE_QUERY_KEY, i18n.language],
		queryFn: async () => packageService.getPackagesAvailable(facilityId),
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	const data = useMemo<PackagesAvailable[] | []>(() => {
		if (!query.data) return [];

		return query.data.data;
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
