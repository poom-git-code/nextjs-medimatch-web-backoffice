import { useMutation } from "@tanstack/react-query";
import { useServices } from "@hooks/useServices";
import { ActionableHook } from "@shared/types/hook";
import { PackageLogsUserExportCsvQuery } from "@services/facilityService";

interface QueryExportCsvFile {
	query: PackageLogsUserExportCsvQuery;
	facilityId: number;
	searchPackage?: string;
}

type State = {
	error: any;
	isLoading: boolean;
};

type Action = {
	execute: (parameters: QueryExportCsvFile) => void;
	clear: () => void;
};

export type useExportCsvFileMutationProps = {
	onSuccess?: (csv: ArrayBuffer) => void;
	onError?: (error: Error | undefined) => void;
};

export const useexportCsvFileMutation = ({
	onSuccess,
	onError,
}: useExportCsvFileMutationProps): ActionableHook<State, Action> => {
	const { facilityService } = useServices();

	const exportCsvFileMutation = useMutation({
		mutationFn: async (parameters: QueryExportCsvFile) => {
			return await facilityService.exportCsvFile(
				parameters.query,
				parameters.facilityId,
				parameters.searchPackage
			);
		},
		onError: (error: Error | undefined) => {
			onError?.(error);
		},
		onSuccess: (csv: ArrayBuffer) => {
			onSuccess?.(csv);
		},
	});

	return {
		state: {
			error: exportCsvFileMutation.error,
			isLoading: exportCsvFileMutation.isPending,
		},
		actions: {
			execute: exportCsvFileMutation.mutate,
			clear: exportCsvFileMutation.reset,
		},
	};
};
