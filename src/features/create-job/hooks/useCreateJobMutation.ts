import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServices } from "@hooks/useServices";
import { ActionableHook } from "@shared/types/hook";
import { CreateJobPartTime } from "../types";
import { JOB_LIST_QUERY_KEY } from "@features/job-list/hooks/useJobListQuery";

type State = {
	error: Error | null;
	isLoading: boolean;
};

type Action = {
	execute: (parameters: CreateJobPartTime) => void;
	clear: () => void;
};

export type useCreateJobMutationProps = {
	onSuccess?: () => void;
	onError?: (error: Error | undefined) => void;
};

export const useCreateJobPartTimeMutation = ({
	onSuccess,
	onError,
}: useCreateJobMutationProps): ActionableHook<State, Action> => {
	const { jobService } = useServices();
	const queryClient = useQueryClient();

	const createJobPartTimeMutation = useMutation({
		mutationFn: async (parameters: CreateJobPartTime) => {
			return await jobService.createJobPartTime(
				parameters.facilityId,
				parameters.departmentId,
				parameters.body,
			);
		},
		onError: (error: Error | undefined) => {
			onError?.(error);
		},
		onSuccess: () => {
			queryClient.removeQueries({ queryKey: JOB_LIST_QUERY_KEY });
			onSuccess?.();
		},
	});

	return {
		state: {
			error: createJobPartTimeMutation.error ?? null,
			isLoading: createJobPartTimeMutation.isPending,
		},
		actions: {
			execute: createJobPartTimeMutation.mutate,
			clear: createJobPartTimeMutation.reset,
		},
	};
};
