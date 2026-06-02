"use client";

import React from "react";
import { useTranslation } from "react-i18next";
import { Popover, PopoverContent, PopoverTrigger } from "@components/ui/Popover";
import { ActionButton } from "@components/shared/ActionButtons";
import { ActionCheckboxGroup } from "@components/shared/ActionCheckboxGroup";
import { ActionSelectMulti } from "@components/shared/ActionSelectMulti";
import { IconFilter } from "@assets/icons/Filter";
import { useSpecialtiesQuery } from "../hooks/useSpecialtiesQuery";
import { FilterValues } from "../types";

const FIT_SCORE_OPTIONS = [
	{ label: "0-50%", value: "0-50" },
	{ label: "51-80%", value: "51-80" },
	{ label: "81-100%", value: "81-100" },
];

const FIT_SCORE_RANGE_MAP: Record<string, { min: number; max: number }> = {
	"0-50": { min: 0, max: 50 },
	"51-80": { min: 51, max: 80 },
	"81-100": { min: 81, max: 100 },
};

interface ApplicantsFilterPopoverProps {
	onApply: (filter: FilterValues) => void;
}

export const ApplicantsFilterPopover = ({ onApply }: ApplicantsFilterPopoverProps) => {
	const { t } = useTranslation("job_applicants");
	const [open, setOpen] = React.useState(false);
	const { specialtyOptions } = useSpecialtiesQuery();

	const USER_LEVEL_OPTIONS = [
		{ label: t("filter.user_level.level_1"), value: "1" },
		{ label: t("filter.user_level.level_2"), value: "2" },
		{ label: t("filter.user_level.level_3"), value: "3" },
	];

	const [specialties, setSpecialties] = React.useState<string[]>([]);
	const [userLevels, setUserLevels] = React.useState<string[]>([]);
	const [fitScores, setFitScores] = React.useState<string[]>([]);

	const handleApply = () => {
		const ranges = fitScores.map((v) => FIT_SCORE_RANGE_MAP[v]).filter(Boolean);
		const fitScoreMin = ranges.length ? Math.min(...ranges.map((r) => r.min)) : undefined;
		const fitScoreMax = ranges.length ? Math.max(...ranges.map((r) => r.max)) : undefined;

		onApply({
			specialityIds: specialties.length ? specialties.map(Number) : undefined,
			userLevels: userLevels.length ? userLevels.map(Number) : undefined,
			fitScoreMin,
			fitScoreMax,
		});
		setOpen(false);
	};

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<ActionButton
					variant="normal"
					className="px-4 h-10! bg-white hover:bg-gray-50 flex items-center gap-2 border border-gray-300 rounded-lg text-sm text-text-gray-body"
				>
					<IconFilter className="w-4 h-4" />
					<span>{t("filter.button")}</span>
				</ActionButton>
			</PopoverTrigger>
			<PopoverContent align="end" className="w-80 p-5 rounded-xl shadow-lg bg-white drop-shadow-lg">
				<p className="font-semibold text-[18px] text-text-neutral-gray-500 mb-4">{t("filter.title")}</p>

				{/* Specialty */}
				<div className="mb-4">
					<ActionSelectMulti
						label={t("filter.specialty.label")}
						placeholder={t("filter.specialty.placeholder")}
						selectedValues={specialties}
						onValueChange={setSpecialties}
						options={specialtyOptions}
					/>
				</div>

				{/* User Level */}
				<div className="mb-4">
					<p className="text-[12px] font-normal text-text-gray-body mb-2">{t("filter.user_level.label")}</p>
					<ActionCheckboxGroup
						options={USER_LEVEL_OPTIONS}
						value={userLevels}
						onChange={setUserLevels}
						orientation="horizontal"
					/>
				</div>

				{/* Fit Score */}
				<div className="mb-4">
					<p className="text-[12px] font-normal text-text-gray-body mb-2">{t("filter.fit_score.label")}</p>
					<ActionCheckboxGroup
						options={FIT_SCORE_OPTIONS}
						value={fitScores}
						onChange={setFitScores}
						orientation="horizontal"
					/>
				</div>

				<div className="flex justify-end">
					<ActionButton onClick={handleApply} className="px-6">
						{t("filter.apply")}
					</ActionButton>
				</div>
			</PopoverContent>
		</Popover>
	);
};
