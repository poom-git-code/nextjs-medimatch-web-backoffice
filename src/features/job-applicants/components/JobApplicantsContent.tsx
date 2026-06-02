"use client";

import React from "react";
import { useTranslation } from "react-i18next";
import { ActionTabBar } from "@components/shared/ActionTabBar";
import { ApplicantStatus, FilterValues } from "../types";
import { useJobApplicantsQuery } from "../hooks/useJobApplicantsQuery";
import { ApplicantsTable } from "./ApplicantsTable";
import { ApplicantsFilterPopover } from "./ApplicantsFilterPopover";

export const JobApplicantsContent = () => {
	const { t } = useTranslation("job_applicants");
	const [currentTab, setCurrentTab] = React.useState<ApplicantStatus>("pending");
	const [filter, setFilter] = React.useState<FilterValues>({});
	const [page, setPage] = React.useState(1);
	const [limit, setLimit] = React.useState(20);

	const { applicants, hiringPosition, pagination, isLoading } = useJobApplicantsQuery(
		currentTab,
		{ ...filter, page, limit },
	);

	const handleTabChange = (id: string) => {
		setCurrentTab(id as ApplicantStatus);
		setPage(1);
	};

	const subTabs = [
		{ id: "pending", label: t("tab.pending", { count: hiringPosition.pending }) },
		{ id: "hired", label: t("tab.hired", { count: hiringPosition.hired }) },
	];

	const hiringProgress = hiringPosition.max > 0
		? (hiringPosition.hired / hiringPosition.max) * 100
		: 0;

	return (
		<div className="mt-4">
			{/* Top bar: sub-tabs (left) + hiring position + filter (right) */}
			<div className="flex flex-wrap items-center justify-between gap-3 mb-4">
				<ActionTabBar
					tabs={subTabs}
					activeTab={currentTab}
					onTabChange={handleTabChange}
				/>

				<div className="flex items-center gap-3">
					{/* Hiring Position */}
					<div className="flex flex-col gap-1">
						<div className="flex items-center gap-2">
							<span className="text-[13px] text-text-gray-body">{t("hiring_position.label")}</span>
							<span className="text-[13px] font-semibold text-text-gray-body">
								{hiringPosition.hired}/{hiringPosition.max}
							</span>
						</div>
						<div className="w-28 h-1.5 bg-gray-200 rounded-full overflow-hidden">
							<div
								className="h-full rounded-full"
								style={{ width: `${hiringProgress}%`, backgroundColor: "#06B5ED" }}
							/>
						</div>
					</div>

					{/* Filter */}
				<ApplicantsFilterPopover
				onApply={(f) => {
					setFilter(f);
					setPage(1);
				}}
			/>
				</div>
			</div>

			{/* Table */}
			<ApplicantsTable
				applicants={applicants}
				isLoading={isLoading}
				pageIndex={page}
				pageSize={limit}
				rowCount={pagination?.total}
				onPageChange={setPage}
				onPageSizeChange={(size) => {
					setLimit(size);
					setPage(1);
				}}
			/>
		</div>
	);
};
