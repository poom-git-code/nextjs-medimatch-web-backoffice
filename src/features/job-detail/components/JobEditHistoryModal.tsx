import { Dialog, DialogContent } from "@components/ui/Dialog";
import { LoadingSpin } from "@components/ui/LoadingSpin";
import { JobEditLogItem } from "@services/jobService";
import dayjs from "dayjs";
import { TFunction } from "i18next";
import { useTranslation } from "react-i18next";

// BR-08: track เฉพาะ Compensation (Wage) + User Tier — ตัด currency, wage_type, hide_compensation ออก
const VISIBLE_FIELDS = ["min_wage", "max_wage", "candidateLevels"] as const;
type VisibleField = (typeof VISIBLE_FIELDS)[number];

const FIELD_LABEL_KEYS: Record<VisibleField, string> = {
	min_wage: "history_modal.field.min_wage",
	max_wage: "history_modal.field.max_wage",
	candidateLevels: "history_modal.field.candidate_levels",
};

function formatFieldValue(
	field: VisibleField,
	value: unknown,
	allAfter: Record<string, unknown>,
	t: TFunction,
): string {
	if (value === null || value === undefined) return "-";

	if (field === "min_wage" || field === "max_wage") {
		const currency = String(allAfter.currency ?? "THB");
		const wageType = String(allAfter.wage_type ?? "");
		const suffix = wageType
			? t(`history_modal.wage_suffix.${wageType}`, { defaultValue: "" })
			: "";
		return `${value} ${currency}${suffix}`;
	}

	if (field === "candidateLevels") {
		// BR-16: User Tier values (Level 1, 2 ...) ไม่แปล — คงเป็น EN เสมอ
		if (!Array.isArray(value)) return String(value);
		return value.length > 0
			? t("history_modal.level_value", { levels: value.join(", ") })
			: "-";
	}

	return String(value);
}

interface TimelineEntryProps {
	index: number;
	total: number;
	createdAt: string;
	performedBy: string;
	metadata: JobEditLogItem["metadata"];
}

const TimelineEntry = ({ index, total, createdAt, performedBy, metadata }: TimelineEntryProps) => {
	const { t } = useTranslation("job_detail");
	// BE คืน desc (ใหม่ → เก่า) — index 0 = ใหม่สุด, total = revision number ของรายการนั้น (ตามลำดับเวลา)
	const number = total - index;
	const isLast = index === total - 1;
	const allChanged: string[] = metadata?.changedFields ?? [];
	const visibleChanged = allChanged.filter((f): f is VisibleField =>
		(VISIBLE_FIELDS as readonly string[]).includes(f),
	);

	return (
		<div className="flex gap-5">
			<div className="flex flex-col items-center shrink-0">
				<div className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 text-gray-500 text-sm font-medium">
					{number}
				</div>
				{!isLast && <div className="w-px flex-1 bg-gray-200 mt-1" />}
			</div>

			<div
				className={`flex-1 min-w-0 grid grid-cols-[140px_1fr] gap-x-4 ${
					isLast ? "pb-2" : "pb-8"
				}`}
			>
				<div className="text-sm text-gray-700 pt-0.5 whitespace-nowrap">
					{dayjs(createdAt).format("DD MMM YYYY HH:mm")}
				</div>

				<div>
					<p className="text-sm text-gray-700 mb-2">
						{t("history_modal.by")}&nbsp;
						<span className="text-info-blue-primary font-medium">{performedBy}</span>
					</p>
					{visibleChanged.length > 0 && (
						<div className="space-y-1">
							{visibleChanged.map((field) => {
								const label = t(FIELD_LABEL_KEYS[field]);
								return (
									<p key={field} className="text-sm text-gray-700">
										{label} {t("history_modal.has_been_changed_to")}&nbsp;&nbsp;
										<span className="text-info-blue-primary font-medium">
											{formatFieldValue(field, metadata!.after[field], metadata!.after, t)}
										</span>
									</p>
								);
							})}
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

interface JobEditHistoryModalProps {
	open: boolean;
	onClose: () => void;
	isLoading: boolean;
	items: JobEditLogItem[];
}

const JobEditHistoryModal = ({ open, onClose, isLoading, items }: JobEditHistoryModalProps) => {
	const { t } = useTranslation("job_detail");

	const renderBody = () => {
		if (isLoading) {
			return (
				<div className="flex justify-center py-10">
					<LoadingSpin className="h-8 w-8 text-info-blue-primary" />
				</div>
			);
		}
		if (items.length === 0) {
			return (
				<div className="flex flex-col items-center justify-center text-center py-12">
					<svg
						aria-hidden
						className="mb-3 h-12 w-12 text-gray-300"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.5"
					>
						<circle cx="12" cy="12" r="9" />
						<path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
					</svg>
					<p className="text-sm font-medium text-gray-700">
						{t("history_modal.empty.title")}
					</p>
					<p className="mt-1 text-sm text-gray-400">
						{t("history_modal.empty.description")}
					</p>
				</div>
			);
		}
		return items.map((item, idx) => (
			<TimelineEntry
				key={item.id}
				index={idx}
				total={items.length}
				createdAt={item.createdAt}
				performedBy={item.performedBy}
				metadata={item.metadata}
			/>
		));
	};

	return (
		<Dialog open={open} onOpenChange={(v) => !v && onClose()}>
			<DialogContent
				className="max-w-[90vw] md:max-w-[800px] p-0 overflow-hidden rounded-2xl"
				showCloseButton={false}
			>
				<div className="flex flex-col max-h-[80vh]">
					<div className="px-10 pt-8 pb-5 shrink-0 text-center">
						<h2 className="text-xl font-bold text-gray-900">{t("history_modal.title")}</h2>
						<div className="w-14 h-1 bg-primary-active-500 rounded-full mt-2 mx-auto" />
					</div>

					<div className="px-10 pb-4 shrink-0">
						<p className="text-sm font-bold text-gray-800">
							{t("history_modal.edited_count", { count: items.length })}
						</p>
					</div>

					<div className="flex-1 overflow-y-auto px-10 pb-4">{renderBody()}</div>

					<div className="px-10 py-5 flex justify-end shrink-0">
						<button
							onClick={onClose}
							className="px-8 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors cursor-pointer"
						>
							{t("history_modal.close")}
						</button>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
};

JobEditHistoryModal.displayName = "JobEditHistoryModal";

export default JobEditHistoryModal;
