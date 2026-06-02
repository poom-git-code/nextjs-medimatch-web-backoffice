import { useServices } from "@hooks/useServices";
import { JobEditLogItem } from "@services/jobService";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

export const JOB_EDIT_HISTORY_QUERY_KEY = ["job-edit-history"];

// TR-006: เรียก endpoint ใหม่ที่ medimatch-backoffice prefix (Direct URL Guarded)
//         BE คืน sortOrder=desc แล้ว — FE ไม่ต้อง reverse
export const useJobEditHistoryQuery = (facilityId: number, jobId: number, enabled = false) => {
	const { jobService } = useServices();

	const query = useQuery({
		queryKey: [...JOB_EDIT_HISTORY_QUERY_KEY, facilityId, jobId],
		queryFn: () => jobService.getJobEditLogs(facilityId, jobId, { limit: 100 }),
		enabled: enabled && Boolean(facilityId > 0 && jobId > 0),
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	const data = useMemo<JobEditLogItem[]>(() => query.data?.items ?? [], [query.data]);

	return {
		data,
		isLoading: query.isFetching,
		refetch: query.refetch,
	};
};
