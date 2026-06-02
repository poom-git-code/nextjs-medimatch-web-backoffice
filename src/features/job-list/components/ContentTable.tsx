import { DataTable } from "@components/shared/ActionTabel";
import { ColumnDef } from "@tanstack/react-table";
import { useTranslation } from "react-i18next";
import { useUserContextStore } from "@stores/userContext";
import { useJobListStore } from "../hooks/useJobListStore";
import { useJobListQuery } from "../hooks/useJobListQuery";
import { useDebounce } from "@hooks/useDebounce";
import { JobListApiItem, JobListQuery } from "@services/jobService";
import {
	JOB_STATUS_COLOR_MAP,
	JOB_STATUS_LABEL_KEY_MAP,
	JobStatusBadgeColor,
} from "../types";
import { Chip } from "@components/ui/Chip";
import { ActionButton } from "@components/shared/ActionButtons";
import { IconEye } from "@assets/icons/eye";
import { IconInformationCircleContained } from "@assets/icons/InformationCircleContained";
import { IconAlertTriangle } from "@assets/icons/AlertTriangle";
import { ArrowDown, ArrowUp, ArrowUpDown, RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { resolveApplicationPath } from "@shared/types/applicationPath";
import { Roles } from "@shared/types/roles";
import { useRequireRoles } from "@hooks/useRequireRoles";
import dayjs from "dayjs";
import React from "react";

const chipVariantMap: Record<JobStatusBadgeColor, string> = {
	green: "Success",
	gray: "Normal",
	yellow: "Warning",
	red: "Error",
};

type SortableColumnId =
	| "job_code"
	| "job_title"
	| "department"
	| "status"
	| "created_at";

type SortHeaderProps = {
	id: SortableColumnId;
	label: string;
	currentSortBy: string;
	currentSortOrder: "asc" | "desc";
	onSort: (id: SortableColumnId) => void;
};

// TR-006 + AC-5: column header button with sort direction arrow
const SortHeader = ({ id, label, currentSortBy, currentSortOrder, onSort }: SortHeaderProps) => {
	const isActive = currentSortBy === id;
	const Icon = !isActive ? ArrowUpDown : currentSortOrder === "asc" ? ArrowUp : ArrowDown;
	return (
		<button
			type="button"
			className="flex items-center gap-1"
			onClick={() => onSort(id)}
		>
			<span>{label}</span>
			<Icon className="size-3.5 opacity-60" />
		</button>
	);
};

const ContentTable = () => {
	const { t } = useTranslation("job_list");
	const router = useRouter();
	const userContextStore = useUserContextStore();
	const {
		page,
		pageLimit,
		searchJob,
		statusFilter,
		jobTypeFilter,
		departmentId,
		sortBy,
		sortOrder,
		setPage,
		setPageLimit,
		setSortBy,
		setSortOrder,
	} = useJobListStore();

	const debouncedSearch = useDebounce(searchJob, 300);

	const facilityId = userContextStore.facilityId ?? 0;
	const { isAllowed: isSupervisor } = useRequireRoles([Roles.SUPERVISOR], false);

	// Frontend-only Job Type filter (Phase 1: BE ignores) — if FT selected, skip API call entirely
	// so paginated totals stay consistent with the visible (empty) result set.
	const isFullTimeSelected = jobTypeFilter === "FULLTIME";

	const queryParams: JobListQuery = {
		departmentId: departmentId > 0 ? departmentId : undefined,
		page,
		limit: pageLimit,
		search: debouncedSearch || undefined,
		status: statusFilter !== "all" ? statusFilter : undefined,
		sortBy,
		sortOrder,
	};

	const { data, pagination, isLoading, isError, refetch } = useJobListQuery(
		isFullTimeSelected ? 0 : facilityId,
		queryParams,
	);

	const handleSort = (column: SortableColumnId) => {
		if (sortBy === column) {
			setSortOrder(sortOrder === "asc" ? "desc" : "asc");
		} else {
			setSortBy(column);
			setSortOrder("asc");
		}
	};

	const tableData = isFullTimeSelected ? [] : (data ?? []);
	const total = isFullTimeSelected ? 0 : pagination.total;
	const totalPages = isFullTimeSelected ? 0 : pagination.totalPages;

	const hasActiveFilters =
		Boolean(debouncedSearch) ||
		statusFilter !== "all" ||
		(!isSupervisor && jobTypeFilter !== "all") ||
		departmentId > 0;

	const sortHeader = (id: SortableColumnId, label: string) => () =>
		(
			<SortHeader
				id={id}
				label={label}
				currentSortBy={sortBy}
				currentSortOrder={sortOrder}
				onSort={handleSort}
			/>
		);

	const columns: ColumnDef<JobListApiItem>[] = [
		{
			accessorKey: "jobCode",
			header: sortHeader("job_code", t("table.job_id")),
			cell: ({ row }) => {
				const jobCode = row.original.jobCode || `#${row.original.id}`;
				return <span className="font-normal text-[14px] text-text-gray-body">{jobCode}</span>;
			},
		},
		// Department column — Partner Admin only (ui v1.1 Screen A)
		...(!isSupervisor
			? [
					{
						accessorKey: "departments",
						header: sortHeader("department", t("table.department")),
						cell: ({ row }) => {
							const dept = row.original.departments;
							return (
								<span className="font-normal text-[14px] text-text-gray-body">
									{dept?.departments_name ?? "-"}
								</span>
							);
						},
					} as ColumnDef<JobListApiItem>,
				]
			: []),
		{
			accessorKey: "title",
			header: sortHeader("job_title", t("table.job_title")),
			cell: ({ row }) => (
				<span className="font-normal text-[14px] text-text-gray-body">{row.getValue("title")}</span>
			),
		},
		{
			accessorKey: "status",
			header: sortHeader("status", t("table.status")),
			cell: ({ row }) => {
				const status = row.original.status;
				const statusKey = status?.name ?? "";
				const colorKey = JOB_STATUS_COLOR_MAP[statusKey] ?? "gray";
				const variant = chipVariantMap[colorKey] ?? "Normal";
				const labelI18nKey = JOB_STATUS_LABEL_KEY_MAP[statusKey];
				const displayName = labelI18nKey ? t(labelI18nKey) : statusKey || "-";
				return (
					<Chip
						value={displayName}
						variant={variant as any}
						size="credit_management"
						removable={false}
					/>
				);
			},
		},
		// Job Type column — Partner Admin only (ui v1.1 Screen A)
		...(!isSupervisor
			? [
					{
						accessorKey: "shiftType",
						header: t("table.job_type"),
						cell: () => (
							<Chip
								value="PT"
								variant="PartTime"
								size="credit_management"
								removable={false}
								className="min-w-8 text-center rounded-full"
							/>
						),
					} as ColumnDef<JobListApiItem>,
				]
			: []),
		...(isSupervisor
			? [
					{
						accessorKey: "createdAt",
						header: sortHeader("created_at", t("table.created_at")),
						cell: ({ row }) => {
							const date = row.getValue("createdAt") as string;
							return (
								<span className="font-normal text-[14px] text-text-gray-body">
									{date ? dayjs(date).format("DD MMM YYYY HH:mm") : "-"}
								</span>
							);
						},
					} as ColumnDef<JobListApiItem>,
				]
			: []),
		{
			accessorKey: "hiredCount",
			header: t("table.hired_target"),
			cell: ({ row }) => {
				const hired = row.original.hiredCount ?? 0;
				const target = row.original.requiredPositions ?? 0;
				const applicants = row.original.applicantCount ?? 0;
				return (
					<div className="flex flex-col">
						<span className="font-normal text-[14px] text-text-gray-body">
							{hired} / {target}
						</span>
						{applicants > 0 && (
							<span className="text-[12px] text-text-neutral-gray">
								({applicants} {t("table.applicants")})
							</span>
						)}
					</div>
				);
			},
		},
		...(!isSupervisor
			? [
					{
						accessorKey: "createdAt",
						header: sortHeader("created_at", t("table.created_at")),
						cell: ({ row }) => {
							const date = row.getValue("createdAt") as string;
							return (
								<span className="font-normal text-[14px] text-text-gray-body">
									{date ? dayjs(date).format("DD MMM YYYY HH:mm") : "-"}
								</span>
							);
						},
					} as ColumnDef<JobListApiItem>,
				]
			: []),
		{
			id: "actions",
			header: t("table.actions"),
			enableSorting: false,
			cell: ({ row }) => (
				<ActionButton
					variant="primaryText"
					className="text-info-blue-primary min-w-10! hover:text-info-blue-primary-hover"
					size="s"
					onClick={() => {
						const base = resolveApplicationPath("/jobs/job-list/job-detail");
						router.push(`${base}?jobId=${row.original.id}`);
					}}
				>
					<IconEye className="h-5 w-5" />
				</ActionButton>
			),
		},
	];

	const errorState = (
		<div className="flex flex-col items-center justify-center gap-3">
			<IconAlertTriangle className="size-12" />
			<p className="text-base font-medium text-red-500">{t("table.error_message")}</p>
			<button
				className="flex items-center gap-1.5 text-primary-blue hover:text-info-blue-primary-hover text-sm font-medium"
				onClick={() => refetch()}
			>
				<RefreshCw className="size-4" />
				{t("table.refresh")}
			</button>
		</div>
	);

	const emptyMessage = hasActiveFilters
		? t("table.empty_no_match")
		: isSupervisor
			? t("table.empty_supervisor")
			: t("table.empty_admin");

	const emptyState = (
		<div className="flex flex-col items-center justify-center text-text-neutral-gray gap-3">
			<IconInformationCircleContained className="size-12 opacity-40" color="currentColor" />
			<p className="text-base font-medium">{emptyMessage}</p>
		</div>
	);

	return (
		<DataTable
			columns={columns}
			data={tableData}
			isLoading={isLoading}
			className="h-full"
			tableContainerClassName="flex-1 max-h-none"
			pageCount={totalPages}
			rowCount={total}
			pageIndex={page}
			pageSize={pageLimit}
			onPageChange={setPage}
			onPageSizeChange={setPageLimit}
			noTooltipColumns={["actions", "status", "shiftType", "hiredCount"]}
			nodata={emptyState}
			isError={isError}
			errorState={errorState}
		/>
	);
};

ContentTable.displayName = "ContentTable";

export { ContentTable };
