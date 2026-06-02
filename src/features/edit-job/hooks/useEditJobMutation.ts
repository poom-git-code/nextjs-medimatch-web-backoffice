import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServices } from "@hooks/useServices";
import { ActionableHook } from "@shared/types/hook";
import { EditJobPartTime } from "../types";
import { JOB_LIST_QUERY_KEY } from "@features/job-list/hooks/useJobListQuery";
import { JOB_DETAIL_QUERY_KEY } from "@features/job-detail/hooks/useJobDetailQuery";

type State = {
	error: any;
	isLoading: boolean;
};

type Action = {
	execute: (parameters: EditJobPartTime) => void;
	clear: () => void;
};

export type UseEditJobMutationProps = {
	onSuccess?: () => void;
	onError?: (error: Error | undefined) => void;
};

export const useEditJobMutation = ({
	onSuccess,
	onError,
}: UseEditJobMutationProps): ActionableHook<State, Action> => {
	const { jobService } = useServices();
	const queryClient = useQueryClient();

	const editJobMutation = useMutation({
		mutationFn: async (parameters: EditJobPartTime) => {
			return await jobService.updateJobPartTime(
				parameters.facilityId,
				parameters.departmentId,
				parameters.jobId,
				parameters.body,
			);
		},
		onError: (error: Error | undefined) => {
			onError?.(error);
		},
		onSuccess: () => {
			queryClient.removeQueries({ queryKey: JOB_LIST_QUERY_KEY });
			queryClient.removeQueries({ queryKey: JOB_DETAIL_QUERY_KEY });
			onSuccess?.();
		},
	});

	return {
		state: {
			error: editJobMutation.error,
			isLoading: editJobMutation.isPending,
		},
		actions: {
			execute: editJobMutation.mutate,
			clear: editJobMutation.reset,
		},
	};
};
