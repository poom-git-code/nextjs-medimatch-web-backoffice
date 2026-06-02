import { useState } from "react";
import { useServices } from "@hooks/useServices";
import { useUserContextStore } from "@stores/userContext";
import { useSearchParams } from "next/navigation";

export const useExportCV = () => {
	const { jobService } = useServices();
	const { facilityId } = useUserContextStore();
	const searchParams = useSearchParams();
	const jobId = Number(searchParams.get("jobId") ?? 0);
	const applyId = Number(searchParams.get("applyId") ?? 0);

	const [isExporting, setIsExporting] = useState(false);

	const exportCV = async (fullName: string) => {
		if (!facilityId || !jobId || !applyId) return;
		setIsExporting(true);
		try {
			const buffer = await jobService.exportApplicantCV(facilityId, jobId, applyId);
			const blob = new Blob([buffer], { type: "application/pdf" });
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");

			const sanitized = fullName.replace(/[^a-zA-Z0-9ก-๙\s]/g, "").replace(/\s+/g, "_");
			const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
			const filename = `CV-${sanitized}-${date}.pdf`;

			link.href = url;
			link.download = filename;
			link.click();
			URL.revokeObjectURL(url);
		} finally {
			setIsExporting(false);
		}
	};

	return { exportCV, isExporting };
};
