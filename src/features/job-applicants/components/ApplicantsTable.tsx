"use client";

import { useTranslation } from "react-i18next";
import { DataTable } from "@components/shared/ActionTabel";
import { ActionButton } from "@components/shared/ActionButtons";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@components/ui/Tooltip";
import { IconEye } from "@assets/icons/eye";
import { IconInformationCircleContained } from "@assets/icons/InformationCircleContained";
import { ColumnDef } from "@tanstack/react-table";
import { Building2, Stethoscope, Clock } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Applicant } from "../types";
import { FitScoreCircle } from "./FitScoreCircle";

const AVATAR_COLOR = "#5CA4D9";

const ApplicantAvatar = ({
	avatarUrl,
	name,
	level,
}: {
	avatarUrl: string | null;
	name: string;
	level: number;
}) => {
	const initials = name
		.split(" ")
		.map((n) => n[0])
		.join("")
		.slice(0, 2)
		.toUpperCase();

	return (
		<div className="flex flex-col items-center w-12 shrink-0">
			{avatarUrl ? (
				<img
					src={avatarUrl}
					alt={name}
					className="w-12 h-12 rounded-full object-cover border border-[#1EA78F] relative z-0"
				/>
			) : (
				<div
					className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-medium border border-[#1EA78F] relative z-0"
					style={{ backgroundColor: AVATAR_COLOR }}
				>
					{initials}
				</div>
			)}
			<span className="relative z-2 -mt-3 text-[12px] font-semibold bg-white text-[#1EA78F] border border-[#1EA78F] rounded-lg px-1 whitespace-nowrap">
				Lv. {level}
			</span>
		</div>
	);
};

interface ApplicantsTableProps {
	applicants: Applicant[];
	isLoading?: boolean;
	pageIndex: number;
	pageSize: number;
	rowCount?: number;
	onPageChange?: (page: number) => void;
	onPageSizeChange?: (size: number) => void;
}

export const ApplicantsTable = ({
	applicants,
	isLoading,
	pageIndex,
	pageSize,
	rowCount,
	onPageChange,
	onPageSizeChange,
}: ApplicantsTableProps) => {
	const router = useRouter();
	const searchParams = useSearchParams();
	const jobId = searchParams.get("jobId") ?? "";
	const { t } = useTranslation("job_applicants");

	const emptyState = (
		<div className="flex flex-col items-center justify-center text-text-neutral-gray gap-3">
			<IconInformationCircleContained className="size-12 opacity-40" color="currentColor" />
			<p className="text-base font-medium">{t("table.empty")}</p>
		</div>
	);

	const columns: ColumnDef<Applicant>[] = [
		{
			accessorKey: "name",
			header: t("table.column.name"),
			cell: ({ row }) => {
				const { avatarUrl, level, name, rating, reviewCount } = row.original;
				return (
					<div className="flex items-center gap-3">
						<ApplicantAvatar avatarUrl={avatarUrl} name={name} level={level} />
						<div className="flex flex-col gap-0.5">
							<span className="text-[14px] font-semibold text-text-gray-body whitespace-nowrap">
								{name}
							</span>
							<span className="text-[12px] text-text-neutral-gray">
								⭐ {rating.toFixed(1)}{" "}
								<span className="text-gray-400">{t("table.reviews", { count: reviewCount })}</span>
							</span>
						</div>
					</div>
				);
			},
		},
		{
			accessorKey: "maxExperience",
			header: t("table.column.max_experiences"),
			cell: ({ row }) => {
				const { hospitalType, department, experienceYears, experienceMonths } =
					row.original.maxExperience;
				return (
					<div className="flex flex-col gap-1 text-[12px] text-text-gray-body">
						<div className="flex items-center gap-1.5">
							<Building2 className="w-3.5 h-3.5 text-info-blue-primary shrink-0" />
							<span>{hospitalType}</span>
						</div>
						<div className="flex items-center gap-1.5">
							<Stethoscope className="w-3.5 h-3.5 text-info-blue-primary shrink-0" />
							<span>{department}</span>
						</div>
						<div className="flex items-center gap-1.5">
							<Clock className="w-3.5 h-3.5 text-info-blue-primary shrink-0" />
							<span>
								{experienceYears == null && experienceMonths == null
									? "-"
									: t("table.experience", {
											years: experienceYears ?? "-",
											months: experienceMonths ?? "-",
										})}
							</span>
						</div>
					</div>
				);
			},
		},
		{
			accessorKey: "fitScore",
			header: t("table.column.fit_score"),
			cell: ({ row }) => <FitScoreCircle score={row.original.fitScore} />,
		},
		{
			accessorKey: "specialties",
			header: t("table.column.specialities"),
			cell: ({ row }) => {
				const items = row.original.specialties;
				if (!items.length) return <span className="text-[14px] text-text-gray-body">-</span>;
				return (
					<div className="flex flex-col gap-0.5">
						{items.map((s) => (
							<span key={s} className="text-[13px] text-text-gray-body">
								{s}
							</span>
						))}
					</div>
				);
			},
		},
		{
			id: "actions",
			header: t("table.column.action"),
			enableSorting: false,
			cell: ({ row }) => (
				<ActionButton
					variant="info"
					size="s"
					className="flex items-center gap-1.5 px-3 whitespace-nowrap bg-[#1EA78F] hover:bg-[#1EA78F]/90"
					onClick={() =>
						router.push(
							`/jobs/job-list/job-detail/applicant-detail?jobId=${jobId}&applyId=${row.original.id}`,
						)
					}
				>
					<IconEye className="w-4 h-4" />
					{t("table.view_cv")}
				</ActionButton>
			),
		},
	];

	return (
		<DataTable
			columns={columns}
			data={applicants}
			pageIndex={pageIndex}
			pageSize={pageSize}
			rowCount={rowCount}
			pageCount={rowCount ? Math.ceil(rowCount / pageSize) : undefined}
			onPageChange={onPageChange}
			onPageSizeChange={onPageSizeChange}
			noTooltipColumns={["name", "maxExperience", "fitScore", "actions"]}
			nodata={emptyState}
			isLoading={isLoading}
		/>
	);
};
