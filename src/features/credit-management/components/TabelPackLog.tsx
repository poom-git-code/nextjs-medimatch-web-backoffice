import { ActionChip } from "@components/shared/ActionChip";
import { DataTable } from "@components/shared/ActionTabel";
import { ColumnDef } from "@tanstack/react-table";
import { useTranslation } from "react-i18next";
import { usePackageLogQuery } from "../hooks/usePackageLogQuery";
import { useUserContextStore } from "@stores/userContext";
import { GetPackageLogsResponse, PackageLogsUserQuery } from "@services/packageLogService";
import { FacilityPackageStatus } from "@shared/types/packageType";
import { useCreditManagementListStore } from "../hooks/useCreditManagementListStore";
import { useDebounce } from "@hooks/useDebounce";
import dayjs from "dayjs";
import React, { useMemo } from "react";
import { TAB_TO_STATUS } from "../types";

export const TabelPackLog = () => {
	const { t } = useTranslation("credit_management");
	const userContextStore = useUserContextStore();
	const {
		page,
		pageLimit,
		departmentsId,
		searchPackage,
		JobTypeName,
		actionTabBar,
		setPage,
		setPageLimit,
		setPackageLopData,
	} = useCreditManagementListStore();

	const debouncedSearch = useDebounce(searchPackage, 500);

	const item: PackageLogsUserQuery = {
		departmentId: departmentsId ? Number(departmentsId) : undefined,
		type: JobTypeName,
		page: page,
		limit: pageLimit,
		facilityPackageStatus: TAB_TO_STATUS[actionTabBar],
	};

	const {
		data: { data, totalPages, total, limit, page: currentPag },
		isLoading,
	} = usePackageLogQuery(item, userContextStore.facilityId ?? 0, debouncedSearch);

	React.useEffect(() => {
		setPackageLopData(data);
	}, [data, setPackageLopData]);

	const INCOMING_ACTIONS = ["BUY", "REFUND"];

	const columns = useMemo<ColumnDef<GetPackageLogsResponse>[]>(() => [
		{
			id: "jobId",
			accessorFn: (row) => row.jobCode || (row.jobId > 0 ? String(row.jobId) : null),
			header: t("table.job_id"),
			cell: ({ getValue }) => {
				const value = getValue() as string | null;
				return <span className="font-normal text-[15px] text-text-gray-body">{value ?? "-"}</span>;
			},
		},
		{
			accessorKey: "packageName",
			header: t("table.package"),
			cell: ({ row }) => {
				const text = row.getValue("packageName") as string;
				return <span className="font-normal text-[15px] text-text-gray-body">{text}</span>;
			},
		},
		{
			accessorKey: "departmentName",
			header: t("table.department"),
			cell: ({ row }) => {
				const text = row.getValue("departmentName") as string;
				return <span className="font-normal text-[15px] text-text-gray-body">{text || "-"}</span>;
			},
		},
		{
			accessorKey: "packageType",
			header: t("table.job_type"),
			cell: ({ row }) => {
				const type = row.getValue("packageType") as string;
				const isFullTime = type === "FULLTIME";
				return (
					<ActionChip
						value={isFullTime ? "FT" : "PT"}
						variant={isFullTime ? "FullTime" : "PartTime"}
						size={"credit_management"}
					/>
				);
			},
		},
		{
			accessorKey: "actionType",
			header: t("table.type"),
			cell: ({ row }) => {
				const actionType = row.getValue("actionType") as string;
				const isIncoming = INCOMING_ACTIONS.includes(actionType);
				return (
					<span className={`font-normal text-[15px] ${isIncoming ? "text-green-600" : "text-text-gray-body"}`}>
						{isIncoming ? t("table.incoming") : t("table.outgoing")}
					</span>
				);
			},
		},
		{
			accessorKey: "creditsAmount",
			header: t("table.credit"),
			cell: ({ row }) => {
				const creditsAmount = row.getValue("creditsAmount") as number;
				const actionType = row.original.actionType;
				const isIncoming = INCOMING_ACTIONS.includes(actionType);
				if (creditsAmount === -1) {
					return <span className="font-normal text-[15px] text-text-gray-body">{t("unlimited")}</span>;
				}
				const abs = Math.abs(creditsAmount);
				const sign = isIncoming ? "+" : "-";
				return (
					<span className={`font-normal text-[15px] font-medium ${isIncoming ? "text-green-600" : "text-red-500"}`}>
						{sign}{abs.toLocaleString()}
					</span>
				);
			},
		},
		{
			accessorKey: "creditsBalance",
			header: t("table.balance"),
			cell: ({ row }) => {
				const creditsBalance = row.getValue("creditsBalance") as number;
				const text = creditsBalance === -1 ? t("unlimited") : creditsBalance.toLocaleString();
				return <span className="font-normal text-[15px] text-text-gray-body">{text}</span>;
			},
		},
		{
			accessorKey: "jobTitle",
			header: t("table.job_title"),
			cell: ({ row }) => {
				const text = row.getValue("jobTitle") as string;
				return <span className="font-normal text-[15px] text-text-gray-body">{text || "-"}</span>;
			},
		},
		{
			accessorKey: "createdBy",
			header: t("table.requested_by"),
			cell: ({ row }) => {
				const text = row.getValue("createdBy") as string;
				return <span className="font-normal text-[15px] text-text-gray-body">{text}</span>;
			},
		},
		{
			accessorKey: "createdAt",
			header: t("table.created_on"),
			cell: ({ row }) => {
				const text = row.getValue("createdAt") as string;
				return (
					<span className="font-normal text-[15px] text-text-gray-body">
						{dayjs(text).format("DD MMM YYYY HH:mm")}
					</span>
				);
			},
		},
	], [t]);

	return (
		<DataTable
			columns={columns}
			data={data}
			isLoading={isLoading}
			pageCount={totalPages}
			rowCount={total}
			pageIndex={currentPag}
			pageSize={limit}
			onPageChange={(newPage) => setPage(newPage)}
			onPageSizeChange={(newLimit) => {
				setPageLimit(newLimit);
				setPage(1);
			}}
		/>
	);
};
