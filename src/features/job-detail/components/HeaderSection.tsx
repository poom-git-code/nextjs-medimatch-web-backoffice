import { ActionChip } from "@components/shared/ActionChip";
import { cn } from "@libs/utils/css";
import { useTranslation } from "react-i18next";
import { useJobDetailStore } from "../hooks/useJobDetailStore";
import dayjs from "dayjs";

type StatusVariant = "Warning" | "Success" | "Active" | "Normal" | "Error";

const statusVariantMap: Record<string, StatusVariant> = {
	pending: "Warning",
	pending_approval: "Warning",
	pending_schedule: "Warning",
	open: "Success",
	closed: "Normal",
	cancelled: "Error",
	expired: "Normal",
	rejected: "Error",
};

export const HeaderSection = ({ className }: { className?: string }) => {
	const { t } = useTranslation("job_detail");
	const { jobDetail } = useJobDetailStore();

	if (!jobDetail) return null;

	const statusText = jobDetail.status ?? "";
	const statusKey = statusText.toLowerCase().replace(/[ -]/g, "_");
	const chipVariant = statusVariantMap[statusKey] ?? "Normal";
	const chipLabel = t(`status.${statusKey}`, {
		defaultValue: statusText.charAt(0).toUpperCase() + statusText.slice(1),
	});

	return (
		<div
			className={cn(
				"flex flex-col lg:flex-row lg:items-start justify-between gap-4 w-full py-4",
				className,
			)}
		>
			<div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1 min-w-0">
				<span className="text-xl sm:text-2xl font-semibold text-gray-700 shrink-0">
					{t("job_title_label")}
				</span>
				<h1 className="text-xl sm:text-2xl font-semibold text-info-blue-primary wrap-break-word lg:truncate">
					{jobDetail.title}
				</h1>
				<div className="shrink-0">
					<ActionChip value={chipLabel} variant={chipVariant} />
				</div>
			</div>

			<div className="flex flex-col gap-1.5 w-full lg:w-auto shrink-0">
				<div className="grid grid-cols-2 lg:flex lg:justify-start gap-x-4 gap-y-1">
					<span className="text-gray-700 text-[14px] lg:text-right lg:min-w-32">
						{t("job_id")}
					</span>
					<span className="text-text-slate-gray font-medium text-[14px] lg:text-right">
						{jobDetail.jobCode ?? jobDetail.id}
					</span>
				</div>
				<div className="grid grid-cols-2 lg:flex lg:justify-start gap-x-4 gap-y-1">
					<span className="text-gray-700 text-[14px] lg:text-right lg:min-w-32">
						{t("create_date")}
					</span>
					<span className="text-text-slate-gray font-medium text-[14px] lg:text-right">
						{dayjs(jobDetail.createdAt).format("DD MMM YYYY HH:mm")}
					</span>
				</div>
				<div className="grid grid-cols-2 lg:flex lg:justify-start gap-x-4 gap-y-1">
					<span className="text-gray-700 text-[14px] lg:text-right lg:min-w-32">
						{t("create_by")}
					</span>
					<span className="text-text-slate-gray font-medium text-[14px] lg:text-right">
						{jobDetail?.createdBy?.firstName} {jobDetail?.createdBy?.lastName}
					</span>
				</div>
			</div>
		</div>
	);
};
