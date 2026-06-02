import { useServices } from "@hooks/useServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useUserContextStore } from "@stores/userContext";
import { useSearchParams } from "next/navigation";
import { JOB_APPLICANTS_QUERY_KEY } from "@features/job-applicants/hooks/useJobApplicantsQuery";
import { APPLICANT_DETAIL_QUERY_KEY } from "./useApplicantDetailQuery";

export type UseHireApplicantMutationProps = {
	onSuccess?: () => void;
	onError?: (error: Error | undefined) => void;
};

export const useHireApplicantMutation = ({ onSuccess, onError }: UseHireApplicantMutationProps) => {
	const { jobService } = useServices();
	const { facilityId } = useUserContextStore();
	const searchParams = useSearchParams();
	const jobId = Number(searchParams.get("jobId") ?? 0);
	const applyId = Number(searchParams.get("applyId") ?? 0);
	const queryClient = useQueryClient();

	const mutation = useMutation({
		mutationFn: () => jobService.hireApplicant(facilityId ?? 0, jobId, applyId),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: APPLICANT_DETAIL_QUERY_KEY });
			queryClient.invalidateQueries({ queryKey: JOB_APPLICANTS_QUERY_KEY });
			onSuccess?.();
		},
		onError: (error: Error | undefined) => onError?.(error),
	});

	return {
		state: {
			isLoading: mutation.isPending,
			error: mutation.error,
		},
		actions: {
			execute: mutation.mutate,
		},
	};
};
