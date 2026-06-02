import { useMutation } from "@tanstack/react-query";
import { useServices } from "@hooks/useServices";
import { ActionableHook } from "@shared/types/hook";
import { FacilitPackagesAvailable } from "../types/FacilitPackagesAvailable";
import { PackagesAvailableResponse } from "@services/packageService";
import { useJobListStore } from "./useJobListStore";

type State = {
	error: any;
	isLoading: boolean;
};

type Action = {
	execute: (parameters: FacilitPackagesAvailable) => void;
	clear: () => void;
};

export type useCreateJobMutationProps = {
	onSuccess?: (data: PackagesAvailableResponse) => void;
	onError?: (error: Error | undefined) => void;
};

export const useCreateJobMutation = ({
	onSuccess,
	onError,
}: useCreateJobMutationProps): ActionableHook<State, Action> => {
	const { packageService } = useServices();
	const { setFacilityPackages } = useJobListStore();

	const createJobMutation = useMutation({
		mutationFn: async (parameters: FacilitPackagesAvailable) => {
			return await packageService.getPackagesAvailable(
				parameters.facilityId,
				parameters.package_type,
			);
		},
		onError: (error: Error | undefined) => {
			onError?.(error);
		},
		onSuccess: (data) => {
			setFacilityPackages(data);
			onSuccess?.(data);
		},
	});

	return {
		state: {
			error: createJobMutation.error,
			isLoading: createJobMutation.isPending,
		},
		actions: {
			execute: createJobMutation.mutate,
			clear: createJobMutation.reset,
		},
	};
};
