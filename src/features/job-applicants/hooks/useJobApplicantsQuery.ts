import { useServices } from "@hooks/useServices";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useUserContextStore } from "@stores/userContext";
import { useSearchParams } from "next/navigation";
import { Apply, JobApplicantsQuery } from "@services/jobService";
import { Applicant, ApplicantStatus, FilterValues } from "../types";

export const JOB_APPLICANTS_QUERY_KEY = ["job-applicants"];

const STATUS_ID_MAP: Record<ApplicantStatus, number> = {
	pending: 1,
	hired: 4,
};

function mapApplyToApplicant(apply: Apply): Applicant {
	return {
		id: apply.applyId,
		avatarUrl: apply.avatarUrl,
		name: apply.fullName,
		level: apply.userLevel,
		rating: 0,
		reviewCount: 0,
		maxExperience: {
			hospitalType: apply.maxExperience.facilitySize,
			department: apply.maxExperience.departmentName,
			experienceYears: apply.maxExperience.years,
			experienceMonths: apply.maxExperience.months,
		},
		fitScore: apply.fitScore,
		specialties: apply.specialities.map((s) => s.name),
		status: apply.statusId === STATUS_ID_MAP.pending ? "pending" : "hired",
	};
}

export const useJobApplicantsQuery = (status: ApplicantStatus, filter: FilterValues) => {
	const { jobService } = useServices();
	const { facilityId } = useUserContextStore();
	const searchParams = useSearchParams();
	const jobId = Number(searchParams.get("jobId") ?? 0);

	const query = useQuery({
		queryKey: [...JOB_APPLICANTS_QUERY_KEY, facilityId, jobId, status, filter],
		queryFn: async () => {
			const queryParams: JobApplicantsQuery = {
				statusId: STATUS_ID_MAP[status],
				specialityIds: filter.specialityIds?.length ? filter.specialityIds : undefined,
				userLevels: filter.userLevels?.length ? filter.userLevels : undefined,
				fitScoreMin: filter.fitScoreMin,
				fitScoreMax: filter.fitScoreMax,
				page: filter.page,
				limit: filter.limit,
			};
			return jobService.getJobApplicants(facilityId ?? 0, jobId, queryParams);
		},
		enabled: Boolean(facilityId && facilityId > 0 && jobId > 0),
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	const applicants = useMemo<Applicant[]>(() => {
		if (!query.data?.applies) return [];
		return query.data.applies.map(mapApplyToApplicant);
	}, [query.data]);

	const hiringPosition = useMemo(() => {
		return query.data?.hiringPosition ?? { hired: 0, pending: 0, max: 0 };
	}, [query.data]);

	return {
		applicants,
		hiringPosition,
		pagination: query.data?.pagination ?? null,
		isLoading: query.isFetching,
		error: query.error,
		refetch: query.refetch,
	};
};
