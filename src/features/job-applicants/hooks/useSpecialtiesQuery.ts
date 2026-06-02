import { useQuery } from "@tanstack/react-query";
import { useServices } from "@hooks/useServices";
import { useJobDetailStore } from "@features/job-detail/hooks/useJobDetailStore";

export const useSpecialtiesQuery = () => {
	const { masterDataService } = useServices();
	const { jobDetail } = useJobDetailStore();
	const roleId = jobDetail?.role?.id ?? 0;

	const query = useQuery({
		queryKey: ["specialties", roleId],
		queryFn: () => masterDataService.getSpecialties(roleId),
		enabled: roleId > 0,
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	const specialtyOptions = (query.data ?? []).map((s) => ({
		label: s.name,
		value: String(s.id),
	}));

	return {
		specialtyOptions,
		isLoading: query.isLoading,
	};
};
