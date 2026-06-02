"use client";

import * as React from "react";
import {
	ColumnDef,
	flexRender,
	getCoreRowModel,
	useReactTable,
	getSortedRowModel,
	SortingState,
	getPaginationRowModel,
	getFilteredRowModel,
	RowSelectionState, // เพิ่มตัวจัดการ selection
} from "@tanstack/react-table";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
	TableContainer,
} from "@components/ui/Table";
import { Inbox, ChevronLeft, ChevronRight, Loader2, AlertTriangle, RefreshCw } from "lucide-react";
import { cn } from "@libs/utils/css";
import { ActionCheckbox } from "./ActionCheckbox";
import { ActionSelect } from "./ActionSelect";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";

interface DataTableProps<TData, TValue> {
	columns: ColumnDef<TData, TValue>[];
	data: TData[];
	isLoading?: boolean;
	// เพิ่ม Props สำหรับการเลือก
	enableSelection?: boolean;
	onSelectionChange?: (selectedData: TData[]) => void;
	// --- เพิ่ม Props สำหรับการควบคุม Pagination จากภายนอก ---
	pageCount?: number; // จำนวนหน้าทั้งหมด
	rowCount?: number; // จำนวนแถวทั้งหมด (ถ้ามี)
	pageIndex: number; // หน้าปัจจุบัน (เริ่มที่ 0 หรือ 1 ตามการจัดการของคุณ)
	pageSize: number; // จำนวนแถวต่อหน้า
	onPageChange?: (page: number) => void;
	onPageSizeChange?: (pageSize: number) => void;
	noSideBorder?: boolean; // สำหรับเอาขอบซ้าย-ขวาออก
	borderRadius?: string; // สำหรับกำหนดความมน
	nodata?: React.ReactNode;
	isError?: boolean;
	errorState?: React.ReactNode;
	// เพิ่ม Props สำหรับควบคุม tooltip columns
	noTooltipColumns?: string[]; // accessorKey ของ columns ที่ไม่ต้องแสดง tooltip
	className?: string;
	tableContainerClassName?: string;
}

function DataTable<TData, TValue>({
	columns,
	data,
	isLoading,
	enableSelection = false, // default เป็นไม่มี
	onSelectionChange,
	pageCount,
	rowCount,
	pageIndex,
	pageSize,
	onPageChange,
	onPageSizeChange,
	noSideBorder = false,
	borderRadius,
	nodata,
	isError,
	errorState,
	noTooltipColumns = [],
	className,
	tableContainerClassName,
}: DataTableProps<TData, TValue>) {
	const [sorting, setSorting] = React.useState<SortingState>([]);
	const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});

	// สร้าง Column สำหรับ Checkbox อัตโนมัติถ้าเปิดใช้งาน
	const finalColumns = React.useMemo(() => {
		if (!enableSelection) return columns;

		const selectionColumn: ColumnDef<TData> = {
			id: "select",
			header: ({ table }) => (
				<ActionCheckbox
					label=""
					checked={table.getIsAllPageRowsSelected()}
					indeterminate={table.getIsSomePageRowsSelected()}
					onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
					aria-label="Select all"
				/>
			),
			cell: ({ row }) => (
				<ActionCheckbox
					label=""
					checked={row.getIsSelected()}
					disabled={!row.getCanSelect()}
					onCheckedChange={(value) => row.toggleSelected(!!value)}
					aria-label="Select row"
				/>
			),
			enableSorting: false,
			enableHiding: false,
			size: 40,
		};

		return [selectionColumn, ...columns];
	}, [columns, enableSelection]);

	const table = useReactTable({
		data,
		columns: finalColumns,
		state: {
			sorting,
			rowSelection,
			pagination: {
				pageIndex: pageIndex - 1,
				pageSize: pageSize,
			},
		},
		manualPagination: true,
		pageCount: pageCount,
		rowCount: rowCount,
		enableRowSelection: enableSelection,
		onRowSelectionChange: setRowSelection,
		onSortingChange: setSorting,
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
		// getPaginationRowModel: getPaginationRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
	});

	// ส่งข้อมูลที่ถูกเลือกกลับไปยัง Parent เมื่อมีการเปลี่ยนแปลง
	React.useEffect(() => {
		if (onSelectionChange) {
			const selectedRows = table.getSelectedRowModel().rows.map((row) => row.original);
			onSelectionChange(selectedRows);
		}
	}, [rowSelection, onSelectionChange, table]);

	// Helper function เพื่อดึง tooltip text จาก cell element
	const getCellTooltipText = React.useCallback(
		(cellId: string, columnId: string, rawValue: any): string | undefined => {
			// ไม่แสดง tooltip สำหรับ columns ที่ระบุไว้ใน noTooltipColumns
			if (noTooltipColumns.includes(columnId)) {
				return undefined;
			}

			// ถ้า raw value เป็น object หรือ null/undefined ให้ดึง text content จาก DOM
			if (rawValue === null || rawValue === undefined || typeof rawValue === "object") {
				const cellElement = document.querySelector(`[data-cell-id="${cellId}"]`) as HTMLElement;
				if (cellElement) {
					const textContent = cellElement.textContent?.trim();
					if (textContent) return textContent;
				}
				return undefined;
			}

			// ถ้าเป็น primitive value ให้ใช้ค่านั้นเลย
			return String(rawValue);
		},
		[noTooltipColumns],
	);

	return (
		<div className={cn("flex flex-col gap-4 w-full overflow-hidden", className)}>
			{/* 1. เพิ่ม wrapper สำหรับ scrolling บนมือถือ */}
			<TableContainer
				className={cn(
					"overflow-auto max-h-271",
					tableContainerClassName,
					noSideBorder ? "border-l-0 border-r-0" : "",
					borderRadius ? `rounded-[${borderRadius}]` : "",
				)}
			>
				{/* 2. ลบ table-fixed ออกชั่วคราวเพื่อให้ตารางปรับขนาดตามเนื้อหาได้ดีขึ้นในจอเล็ก หรือระบุ min-w */}
				<Table className="min-w-200 lg:min-w-full table-auto">
					<TableHeader className="sticky top-0 z-10 shadow-sm">
						{table.getHeaderGroups().map((headerGroup) => (
							<TableRow key={headerGroup.id} className="hover:bg-transparent border-none">
								{headerGroup.headers.map((header) => (
									<TableHead
										key={header.id}
										className="h-12 text-black! font-medium text-[14px] whitespace-nowrap"
										style={
											header.id === "select"
												? { width: "50px" }
												: header.column.columnDef.size !== undefined
													? {
															width: header.column.columnDef.size,
															minWidth: header.column.columnDef.size,
														}
													: undefined
										}
									>
										{header.isPlaceholder ? null : (
											<div
												className={cn(
													"flex items-center gap-2 select-none",
													header.column.getCanSort() ? "cursor-pointer" : "",
												)}
												onClick={header.column.getToggleSortingHandler()}
											>
												{/* ป้องกัน text header ยาวเกินไป */}
												<span className="truncate">
													{flexRender(header.column.columnDef.header, header.getContext())}
												</span>
												{header.column.getCanSort() && (
													<div className="flex flex-col text-gray-400 shrink-0">
														{header.column.getIsSorted() === "asc" ? (
															<ArrowUpwardIcon className="h-5! w-4.75! text-text-primary" />
														) : header.column.getIsSorted() === "desc" ? (
															<ArrowDownwardIcon className="h-5! w-4.75! text-text-primary" />
														) : (
															<ArrowUpwardIcon className="h-5! w-4.75! text-text-gray-body" />
														)}
													</div>
												)}
											</div>
										)}
									</TableHead>
								))}
							</TableRow>
						))}
					</TableHeader>
					<TableBody>
						{isLoading ? (
							<TableRow>
								<TableCell colSpan={finalColumns.length} className="h-48 text-center">
									<div className="flex flex-col justify-center items-center gap-3 text-text-gray-body">
										<Loader2 className="size-10 animate-spin text-primary-active-500" />
										<span className="text-base font-medium">Loading</span>
									</div>
								</TableCell>
							</TableRow>
						) : isError ? (
							<TableRow>
								<TableCell colSpan={finalColumns.length} className="h-48 text-center">
									{errorState ?? (
										<div className="flex flex-col items-center justify-center gap-3">
											<AlertTriangle className="size-12 text-red-500 opacity-80" />
											<p className="text-base font-medium text-red-500">
												Something went wrong. Please try again later.
											</p>
										</div>
									)}
								</TableCell>
							</TableRow>
						) : table.getRowModel().rows?.length ? (
							table.getRowModel().rows.map((row) => (
								<TableRow key={row.id} className={cn(row.getIsSelected() && "bg-primary-outline")}>
									{row.getVisibleCells().map((cell) => {
										const customSize = cell.column.columnDef.size;
										return (
											<TableCell
												key={cell.id}
												data-cell-id={cell.id}
												// 3. จัดการ Text Overflow ให้เป็น ......
												className={cn(
													"py-1 [@media(min-width:768px)]:py-3 [@media(min-width:1024px)]:h-13.75 truncate whitespace-nowrap overflow-hidden text-ellipsis",
													customSize === undefined && "max-w-50",
												)}
												style={
													customSize !== undefined
														? { width: customSize, minWidth: customSize, maxWidth: customSize }
														: undefined
												}
												title={getCellTooltipText(cell.id, cell.column.id, cell.getValue())} // แสดง tooltip เมื่อเอาเมาส์วาง
											>
												{flexRender(cell.column.columnDef.cell, cell.getContext())}
											</TableCell>
										);
									})}
								</TableRow>
							))
						) : (
							<TableRow>
								<TableCell colSpan={finalColumns.length} className="h-75 text-center">
									{/* ... ส่วน Empty State ... */}
									{nodata ? (
										nodata
									) : (
										<div className="flex flex-col items-center justify-center text-gray-400 gap-3">
											<Inbox className="size-12 opacity-20" />
											<p className="text-base font-medium">No data found</p>
										</div>
									)}
								</TableCell>
							</TableRow>
						)}
					</TableBody>
				</Table>
			</TableContainer>

			{/* --- ส่วน Pagination ปรับให้ใช้ Callback จาก Props --- */}
			{data.length > 0 && pageCount && rowCount && (
				<div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 px-2 text-sm text-text-gray-body font-medium">
					<div className="flex items-center gap-8">
						<div className="flex items-center gap-3">
							<span className="whitespace-nowrap">Rows per page:</span>
							<ActionSelect
								label=""
								contariner="pt-0"
								value={pageSize.toString()}
								onValueChange={(value) => onPageSizeChange?.(Number(value))}
								options={[
									{ label: "1", value: "1" },
									{ label: "5", value: "5" },
									{ label: "10", value: "10" },
									{ label: "20", value: "20" },
									{ label: "50", value: "50" },
								]}
								className="h-8 w-14 p-0! border-none shadow-none hover:bg-gray-100"
							/>
						</div>

						<div className="hidden [@media(min-width:445px)]:flex items-center gap-1 whitespace-nowrap">
							<span>
								{(pageIndex - 1) * pageSize + 1}-{Math.min(pageIndex * pageSize, rowCount || 0)}
							</span>
							<span>of</span>
							<span>{rowCount || 0}</span>

							<div className="flex [@media(min-width:640px)]:hidden items-center gap-1 ml-auto sm:ml-0">
								<button
									className="p-1 border-0 rounded-md hover:bg-gray-100 disabled:opacity-30 transition-colors"
									onClick={() => onPageChange?.(pageIndex - 1)}
									disabled={pageIndex <= 1}
								>
									<ChevronLeft className="size-5" />
								</button>
								<button
									className="p-1 border-0 rounded-md hover:bg-gray-100 disabled:opacity-30 transition-colors"
									onClick={() => onPageChange?.(pageIndex + 1)}
									disabled={pageIndex >= (pageCount || 0)}
								>
									<ChevronRight className="size-5" />
								</button>
							</div>
						</div>
					</div>

					<div className="hidden [@media(min-width:640px)]:flex items-center gap-1 ml-auto sm:ml-0">
						<button
							className="p-1 border-0 rounded-md hover:bg-gray-100 disabled:opacity-30 transition-colors"
							onClick={() => onPageChange?.(pageIndex - 1)}
							disabled={pageIndex <= 1}
						>
							<ChevronLeft className="size-5" />
						</button>
						<button
							className="p-1 border-0 rounded-md hover:bg-gray-100 disabled:opacity-30 transition-colors"
							onClick={() => onPageChange?.(pageIndex + 1)}
							disabled={pageIndex >= (pageCount || 0)}
						>
							<ChevronRight className="size-5" />
						</button>
					</div>

					<div className="flex [@media(min-width:445px)]:hidden">
						<div className="flex items-center gap-1 whitespace-nowrap">
							<span>
								{(pageIndex - 1) * pageSize + 1}-{Math.min(pageIndex * pageSize, rowCount || 0)}
							</span>
							<span>of</span>
							<span>{rowCount || 0}</span>

							<div className="flex items-center gap-1 ml-auto sm:ml-0">
								<button
									className="p-1 border-0 rounded-md hover:bg-gray-100 disabled:opacity-30 transition-colors"
									onClick={() => onPageChange?.(pageIndex - 1)}
									disabled={pageIndex <= 1}
								>
									<ChevronLeft className="size-5" />
								</button>
								<button
									className="p-1 border-0 rounded-md hover:bg-gray-100 disabled:opacity-30 transition-colors"
									onClick={() => onPageChange?.(pageIndex + 1)}
									disabled={pageIndex >= (pageCount || 0)}
								>
									<ChevronRight className="size-5" />
								</button>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}

DataTable.displayName = "DataTable";
export { DataTable };
