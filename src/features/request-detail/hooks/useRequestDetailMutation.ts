import { useServices } from "@hooks/useServices";
import { useMutation } from "@tanstack/react-query";

export type UseRequestDetailMutationProps = {
	onSuccess?: () => void;
	onError?: (error: Error | undefined) => void;
};

export const useApproveJobMutation = ({ onSuccess, onError }: UseRequestDetailMutationProps) => {
	const { jobService } = useServices();

	const mutation = useMutation({
		mutationFn: async ({
			facilityId,
			jobId,
			facilityPackageId,
		}: {
			facilityId: number;
			jobId: number;
			facilityPackageId?: number;
		}) => jobService.approvePartTimeJob(facilityId, jobId, facilityPackageId),
		onSuccess: () => onSuccess?.(),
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

export const useRejectJobMutation = ({ onSuccess, onError }: UseRequestDetailMutationProps) => {
	const { jobService } = useServices();

	const mutation = useMutation({
		mutationFn: async ({
			facilityId,
			jobId,
			reason,
		}: {
			facilityId: number;
			jobId: number;
			reason: string;
		}) => jobService.rejectPartTimeJob(facilityId, jobId, reason),
		onSuccess: () => onSuccess?.(),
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
