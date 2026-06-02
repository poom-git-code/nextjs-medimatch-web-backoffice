import RefreshIcon from "@mui/icons-material/Refresh";
import { DataTable } from "@components/shared/ActionTabel";
import { ColumnDef } from "@tanstack/react-table";
import { useTranslation } from "react-i18next";
import { useUserContextStore } from "@stores/userContext";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { usePendingRequequestsStore } from "../hooks/usePendingRequequestsStore";
import { useDebounce } from "@hooks/useDebounce";
import { usePendingRequequestsQuery } from "../hooks/usePendingRequequestsQuery";
import {
	DepartmentPendingApprovaQuery,
	PendingApprovalJobsResponse,
} from "@services/jobService";
import dayjs from "dayjs";
import { formatDateForAPI } from "@libs/utils/date";
import { IconAlertTriangle } from "@assets/icons/AlertTriangle";
import { ActionButton } from "@components/shared/ActionButtons";
import { IconEye } from "@assets/icons/eye";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ModelApproveJob from "@components/shared/model-dialog/ModelApproveJob";
import ModelRejectJob from "@components/shared/model-dialog/ModelRejectJob";
import {
	useApprovePartTimeJobMutation,
	useRejectPartTimeJobMutation,
} from "../hooks/usePendingRequestsMutation";
import useToast from "@hooks/useToast";
import { PackagesAvailable } from "@services/packageService";

export const TabelPendingRequequests = () => {
	const { t } = useTranslation("credit_management");
	const router = useRouter();
	const userContextStore = useUserContextStore();
	const {
		page,
		pageLimit,
		departmentsId,
		searchJob,
		JobTypeName,
		setPage,
		setPageLimit,
		date,
		modelApproveOpen,
		setModelApproveOpen,
		modelRejectOpen,
		setModelRejectOpen,
		setPendingRequestsLength,
		jobTabel,
		setJobTabel,
	} = usePendingRequequestsStore();

	const debouncedSearch = useDebounce(searchJob, 500);

	const { actions: toastActions } = useToast();

	const item: DepartmentPendingApprovaQuery = {
		departmentId: departmentsId ? Number(departmentsId) : undefined,
		type: JobTypeName,
		page: page,
		limit: pageLimit,
		startDate: formatDateForAPI(date.start),
		endDate: formatDateForAPI(date.end),
	};

	const { data, isLoading, error, refetch } = usePendingRequequestsQuery(
		item,
		userContextStore.facilityId ?? 0,
		debouncedSearch,
	);

	const { actions: approveActions, state: approveState } = useApprovePartTimeJobMutation({
		onSuccess: () => {
			toastActions.success("Job approved successfully.");
			setJobTabel(undefined);
			setModelApproveOpen(false);
			refetch();
		},
		onError: () => {
			toastActions.error("Failed to approve job. Please try again.");
		},
	});

	const { actions: rejectActions, state: rejectState } = useRejectPartTimeJobMutation({
		onSuccess: () => {
			toastActions.success("Job rejected successfully.");
			setJobTabel(undefined);
			setModelRejectOpen(false);
			refetch();
		},
		onError: () => {
			toastActions.error("Failed to reject job. Please try again.");
		},
	});

	const dataTableData = "data" in data ? data.data : [];
	const total = "meta" in data ? data.meta.total : 0;
	const totalPages = "meta" in data ? data.meta.totalPages : 0;
	const currentPag = "meta" in data ? data.meta.page : 0;
	const limit = "meta" in data ? data.meta.limit : 0;

	useEffect(() => {
		if ("data" in data) {
			setPendingRequestsLength(dataTableData.length);
		}
	}, [dataTableData]);

	const columns: ColumnDef<PendingApprovalJobsResponse>[] = [
		{
			accessorKey: "id",
			header: "Job ID",
			cell: ({ row }) => {
				const text = row.getValue("id") as string;
				return <span className="font-normal text-[15px] text-text-gray-body">{text}</span>;
			},
		},
		{
			accessorKey: "unitType",
			header: "Unit Type",
			cell: ({ row }) => {
				const text = row.getValue("unitType") as string;
				return <span className="font-normal text-[15px] text-text-gray-body">{text}</span>;
			},
		},
		{
			accessorKey: "department",
			header: "Department",
			cell: ({ row }) => {
				const text = row.getValue("department") as { name: string };
				return <span className="font-normal text-[15px] text-text-gray-body">{text.name}</span>;
			},
		},
		{
			accessorKey: "title",
			header: "Job Title",
			cell: ({ row }) => {
				const text = row.getValue("title") as string;
				return <span className="font-normal text-[15px] text-text-gray-body">{text}</span>;
			},
		},
		{
			accessorKey: "requiredPositions",
			header: "Credit",
			cell: ({ row }) => {
				const text = row.getValue("requiredPositions") as number;
				return <span className="font-normal text-[15px] text-text-gray-body">{text}</span>;
			},
		},
		{
			accessorKey: "createdAt",
			header: "Requested on",
			cell: ({ row }) => {
				const text = row.getValue("createdAt") as string;
				return (
					<span className="font-normal text-[15px] text-text-gray-body">
						{dayjs(text).format("DD MMM YYYY HH:mm")}
					</span>
				);
			},
		},
		{
			accessorKey: "publishGroup",
			header: "Actions",
			enableSorting: false,
			cell: ({ row }) => {
				return (
					<div>
						<ActionButton
							variant={"primaryText"}
							className="text-info-blue-primary min-w-13! hover:text-info-blue-primary-hover"
							size={"s"}
							onClick={() => {
								router.push(
									"/jobs/pending-requests/request-detail?jobId=" +
										row.getValue("id"),
								);
							}}
						>
							<IconEye className="h-5.5! w-5.5!" />
						</ActionButton>
					</div>
				);
			},
		},
		{
			accessorKey: "createdBy",
			header: "",
			enableSorting: false,
			cell: ({ row }) => {
				return (
					<div>
						<ActionButton
							variant={"success"}
							className="min-w-10! h-6.5 mr-2 bg-success-green-primary! hover:success-green-primary-hover"
							onClick={() => {
								setJobTabel(row.original);
								setModelApproveOpen(true);
							}}
						>
							<CheckIcon className="size-4!" />
						</ActionButton>
						<ActionButton
							variant={"reject"}
							onClick={() => {
								setJobTabel(row.original);
								setModelRejectOpen(true);
							}}
							className="min-w-10! h-6.5"
						>
							<CloseIcon className="size-4!" />
						</ActionButton>
					</div>
				);
			},
		},
	];

	return (
		<div className="flex flex-col min-h-0 min-w-0 overflow-hidden">
			{error ? (
				<div className="flex flex-col items-center justify-center mt-10">
					<IconAlertTriangle className="h-10! w-10!" />
					<h3 className="font-medium text-red-500 text-[16px] mt-2">
						Something went wrong. Please try again later.
					</h3>

					<ActionButton
						variant={"primaryText"}
						className="text-primary-blue! hover:bg-primary-blue-hover"
						onClick={() => refetch()}
					>
						<RefreshIcon />
						<span>Refresh Page</span>
					</ActionButton>
				</div>
			) : (
				<DataTable
					columns={columns}
					data={dataTableData}
					isLoading={isLoading}
					className="flex-1 min-h-0"
					tableContainerClassName="flex-1 max-h-none"
					pageCount={totalPages}
					rowCount={total}
					pageIndex={currentPag}
					pageSize={limit}
					noTooltipColumns={["createdAt", "publishGroup"]}
					// 2. จัดการ Event การเปลี่ยนค่า
					onPageChange={(newPage) => {
						setPage(newPage);
					}}
					onPageSizeChange={(newLimit) => {
						setPageLimit(newLimit);
						setPage(1);
					}}
					nodata={
						<div className="flex flex-col items-center justify-center text-gray-400 gap-3">
							<ErrorOutlineIcon className="opacity-20 text-[#6B747E]! size-8!" />
							<p className="text-base font-medium">No pending job requests.</p>
						</div>
					}
				/>
			)}

			<ModelApproveJob
				modelApproveOpen={modelApproveOpen}
				setModelApproveOpen={(v) => setModelApproveOpen(Boolean(v))}
				requiredPositions={jobTabel?.requiredPositions ?? 0}
				publishGroup={jobTabel?.publishGroup}
				isLoading={approveState.isLoading}
				error={approveState.error}
				onApproveJob={(packageSelect: PackagesAvailable | undefined) => {
					approveActions.execute({
						facilityId: userContextStore.facilityId ?? 0,
						jobId: jobTabel?.id ?? 0,
						facilityPackageId: packageSelect?.id,
					});
				}}
				onCloseModel={() => {
					setJobTabel(undefined);
					setModelApproveOpen(false);
				}}
			/>
			<ModelRejectJob
				modelRejectJobOpen={modelRejectOpen}
				setModelRejectJobOpen={(v) => setModelRejectOpen(Boolean(v))}
				isLoading={rejectState.isLoading}
				error={rejectState.error}
				onRejectJob={(reason: string) => {
					rejectActions.execute({
						facilityId: userContextStore.facilityId ?? 0,
						jobId: jobTabel?.id ?? 0,
						reason,
					});
				}}
				onCloseModel={() => {
					setJobTabel(undefined);
					setModelRejectOpen(false);
				}}
			/>
		</div>
	);
};
