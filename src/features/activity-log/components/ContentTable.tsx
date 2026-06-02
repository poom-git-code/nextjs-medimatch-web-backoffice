import { DataTable } from "@components/shared/ActionTabel";
import { ColumnDef } from "@tanstack/react-table";
import { useTranslation } from "react-i18next";
import { useUserContextStore } from "@stores/userContext";
import { useActivityLogStore } from "../hooks/useActivityLogStore";
import { useActivityLogQuery } from "../hooks/useActivityLogQuery";
import { toApiDate } from "@libs/utils/date";
import { ActivityLogQuery } from "@services/activityLogService";
import { ActivityLogItem } from "../types";
import { IconInformationCircleContained } from "@assets/icons/InformationCircleContained";
import { IconAlertTriangle } from "@assets/icons/AlertTriangle";
import { RefreshCw } from "lucide-react";
import { cn } from "@libs/utils/css";
import dayjs from "dayjs";

const CELL_CLASS = "font-normal text-sm text-text-gray-body";

const TextCell = ({ value }: { value: string | number | null | undefined }) => (
  <span className={CELL_CLASS}>{value || "-"}</span>
);

const ContentTable = () => {
  const { t } = useTranslation("activity_log");
  const userContextStore = useUserContextStore();
  const {
    page,
    pageLimit,
    actionTypeFilter,
    dateRange,
    sortBy,
    sortOrder,
    setPage,
    setPageLimit,
    setSortBy,
    setSortOrder,
  } = useActivityLogStore();

  const facilityId = userContextStore.facilityId ?? 0;

  const queryParams: ActivityLogQuery = {
    actionType: actionTypeFilter !== "all" ? actionTypeFilter : undefined,
    startDate: toApiDate(dateRange.start),
    endDate: toApiDate(dateRange.end),
    page,
    limit: pageLimit,
    sortBy,
    sortOrder,
  };

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const sortableHeader = (column: string, labelKey: string) => (
    <button className="flex items-center" onClick={() => handleSort(column)}>
      {t(labelKey)}
    </button>
  );

  const { data, pagination, isLoading, isError, refetch } = useActivityLogQuery(
    facilityId,
    queryParams,
  );

  const columns: ColumnDef<ActivityLogItem>[] = [
    {
      accessorKey: "jobCode",
      header: () => sortableHeader("jobCode", "table.job_id"),
      cell: ({ row }) => <TextCell value={row.original.jobCode} />,
    },
    {
      accessorKey: "department",
      header: () => sortableHeader("department", "table.department"),
      cell: ({ row }) => <TextCell value={row.original.department} />,
    },
    {
      accessorKey: "performedBy",
      header: () => sortableHeader("performedBy", "table.by"),
      cell: ({ row }) => <TextCell value={row.original.performedBy} />,
    },
    {
      accessorKey: "createdAt",
      header: () => sortableHeader("createdAt", "table.date"),
      cell: ({ row }) => {
        const date = row.original.createdAt;
        return <TextCell value={date ? dayjs(date).format("DD MMM YYYY HH:mm") : null} />;
      },
    },
    {
      accessorKey: "actionType",
      header: () => sortableHeader("actionType", "table.action"),
      cell: ({ row }) => (
        <TextCell
          value={t(`action_type.${row.original.actionType}`, {
            defaultValue: row.original.actionType,
          })}
        />
      ),
    },
    {
      accessorKey: "description",
      header: t("table.description"),
      size: 400,
      cell: ({ row }) => (
        <div className={cn(CELL_CLASS, "whitespace-normal line-clamp-2")}>
          {row.original.description || "-"}
        </div>
      ),
    },
    {
      accessorKey: "quotaUsed",
      header: () => sortableHeader("quotaUsed", "table.quota_used"),
      cell: ({ row }) => {
        const quota = row.original.quotaUsed;
        return (
          <TextCell
            value={quota > 0 ? `${quota} ${t("table.quota_unit")}` : t("table.quota_dash")}
          />
        );
      },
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

  const emptyState = (
    <div className="flex flex-col items-center justify-center text-text-neutral-gray gap-3">
      <IconInformationCircleContained className="size-12 opacity-40" color="currentColor" />
      <p className="text-base font-medium">{t("table.empty_state")}</p>
    </div>
  );

  return (
    <DataTable
      columns={columns}
      data={data ?? []}
      isLoading={isLoading}
      pageCount={pagination.totalPages}
      rowCount={pagination.total}
      pageIndex={page}
      pageSize={pageLimit}
      onPageChange={setPage}
      onPageSizeChange={setPageLimit}
      noTooltipColumns={["quotaUsed"]}
      nodata={emptyState}
      isError={isError}
      errorState={errorState}
      className="h-full"
      tableContainerClassName="flex-1 max-h-none"
    />
  );
};

ContentTable.displayName = "ContentTable";
export { ContentTable };
