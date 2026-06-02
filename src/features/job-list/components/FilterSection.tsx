import { useTranslation } from "react-i18next";
import { useJobListStore } from "../hooks/useJobListStore";
import { IconSearch } from "@assets/icons/Search";
import { ActionInput } from "@components/shared/ActionInput";
import { ActionSelect, Option } from "@components/shared/ActionSelect";
import { JobStatusName, JobTypeName } from "../types";
import { JobListFilterPopover } from "./JobListFilterPopover";
import { useRequireRoles } from "@hooks/useRequireRoles";
import { Roles } from "@shared/types/roles";

const statusOptions: Option[] = [
	{ label: "All", value: "all" },
	{ label: "Open", value: JobStatusName.OPEN },
	{ label: "Pre-Schedule", value: JobStatusName.PRE_SCHEDULE },
	{ label: "Pending", value: JobStatusName.PENDING },
	{ label: "Closed", value: JobStatusName.CLOSED },
	{ label: "Rejected", value: JobStatusName.REJECTED },
];

const jobTypeOptions: Option[] = [
	{ label: "All", value: "all" },
	{ label: "Part Time", value: JobTypeName.PARTTIME },
	{ label: "Full Time", value: JobTypeName.FULLTIME },
];

const FilterSection = () => {
	const { t } = useTranslation("job_list");
	const { isAllowed: isSupervisor } = useRequireRoles([Roles.SUPERVISOR], false);
	const {
		searchJob,
		setSearchJob,
		statusFilter,
		setStatusFilter,
		jobTypeFilter,
		setJobTypeFilter,
	} = useJobListStore();
	const searchPlaceholder = isSupervisor
		? t("filter.search_placeholder_supervisor")
		: t("filter.search_placeholder_admin");

	return (
		<div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4 justify-end">
			{/* Search */}
			<div className="w-full sm:max-w-90">
				<ActionInput
					label={searchPlaceholder}
					placeholder={searchPlaceholder}
					value={searchJob}
					onChange={(e) => setSearchJob(e.target.value)}
					suffixIcon={<IconSearch />}
					className="h-10 text-sm"
					contariner="pt-0"
				/>
			</div>

			{/* Job Type dropdown — Partner Admin only (spec ui v1.1 Screen A vs B) */}
			{!isSupervisor && (
				<div className="w-full sm:w-45">
					<ActionSelect
						label={t("filter.job_type")}
						placeholder={t("filter.job_type")}
						value={jobTypeFilter || "all"}
						onValueChange={setJobTypeFilter}
						options={jobTypeOptions}
						contariner="pt-0"
						className="h-10 text-sm"
					/>
				</div>
			)}

			{/* Status dropdown */}
			<div className="w-full sm:w-45">
				<ActionSelect
					label={t("filter.status")}
					placeholder={t("filter.status")}
					value={statusFilter === "all" ? "all" : statusFilter}
					onValueChange={setStatusFilter}
					options={statusOptions}
					contariner="pt-0"
					className="h-10 text-sm"
				/>
			</div>

			{/* Filter popover */}
			<JobListFilterPopover />
		</div>
	);
};

FilterSection.displayName = "FilterSection";

export { FilterSection };
