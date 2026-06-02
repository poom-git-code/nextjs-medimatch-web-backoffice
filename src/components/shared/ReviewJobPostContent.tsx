import * as React from "react";
import { cn } from "@libs/utils/css";
import { ActionChip } from "@components/shared/ActionChip";
import { IconCalendarFigma } from "@assets/icons/IconCalendar";
import { IconClock } from "@assets/icons/Clock";
import dayjs from "dayjs";
import { useTranslation } from "react-i18next";
import { formatTimeToAmPm } from "@libs/utils/formatters";

// คอมโพเนนต์ช่วยแสดงป้าย Tag
const Badge = ({ children, className }: { children: React.ReactNode; className?: string }) => (
	<span className={cn("px-3 py-1 text-xs font-medium rounded-full", className)}>{children}</span>
);

interface ReviewJobPostContentProp {
	form: any;
	jobTypeName?: string;
	actions?: React.ReactNode;
}

export const ReviewJobPostContent = ({ form, jobTypeName, actions }: ReviewJobPostContentProp) => {
	const { t } = useTranslation("create_job");

	// สไตล์การจัด Grid พื้นฐาน
	const gridItemClass = "flex flex-col gap-1";
	const labelClass = "text-sm text-[#718096]";
	const valueClass = "text-base font-semibold text-[#1A202C]";

	const perType: Record<string, string> = {
		per_hour: t("dialog.reviewJob.perType.per_hour"),
		per_day: t("dialog.reviewJob.perType.per_day"),
	};

	const wage =
		Number(form.minWage) === Number(form.maxWage)
			? form.minWage
			: `${form.minWage} - ${form.maxWage}`;

	const showOriginalAudience =
		!!form.originalPublishGroupName &&
		form.originalPublishGroupName !== form.publishGroupName;

	return (
		<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
			{/* คอลัมน์ซ้าย (ใหญ่กว่า): รายละเอียดงานหลัก */}
			<div className="col-span-3 flex flex-col gap-6">
				<div className="bg-neutral-light-gray p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-5">
					{/* หัวข้อและประเภทงาน */}
					<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
						<div className="flex flex-col sm:flex-row sm:items-center gap-3">
							<h2 className="text-2xl font-bold text-info-blue-primary">{form.title}</h2>
							{jobTypeName && (
								<ActionChip
									className="max-w-25!"
									size={"credit_management"}
									value={jobTypeName}
									variant={"Verified"}
								/>
							)}
						</div>
						{actions && <div className="shrink-0">{actions}</div>}
					</div>

					{/* วันเวลาทำงาน */}
					<div className="flex flex-col sm:flex-row gap-4 text-[#4A5568]">
						<div className="flex items-center gap-2.5">
							<IconCalendarFigma className="size-5" color="#6B747E" />
							<span className="text-sm text-gray-700">
								{t("dialog.reviewJob.work_date", {
									date: dayjs(form.workDate).format("DD MMM YYYY"),
								})}
							</span>
						</div>
						<div className="flex items-center gap-2.5">
							<IconClock className="size-5" color="#6B747E" />
							<span className="text-sm text-gray-700">
								{t("dialog.reviewJob.work_time", {
									start_time: form.startTime,
									end_time: form.endTime,
								})}
							</span>
						</div>
					</div>

					{/* รายละเอียดงาน */}
					<div className="flex flex-col gap-2.5">
						<h3 className="text-lg font-semibold text-text-gray-body">
							{t("dialog.reviewJob.job_description")}
						</h3>
						<p className="text-sm text-text-gray-body font-normal pl-2">{form.description}</p>
					</div>

					{/* ตารางรายละเอียดแบบ Grid */}
					<div className="border bg-white border-gray-200 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-x-8 gap-y-5">
						{/* Department Name */}
						<div className={cn(gridItemClass, "col-span-4 sm:col-span-2")}>
							<span className={labelClass}>{t("dialog.reviewJob.department_name")}</span>
							<span className={valueClass}>{form.departmentName}</span>
						</div>

						{/* Working Unit */}
						<div className={cn(gridItemClass, "col-span-4 sm:col-span-2")}>
							<span className={labelClass}>{t("dialog.reviewJob.working_unit")}</span>
							<div className="flex flex-wrap gap-2 items-center">
								{form.unitName && (
									<Badge className="bg-[#00A896] text-white text-xs">{form.unitName}</Badge>
								)}
								{(form.subUnitObjects as { id: string; name: string }[])?.length > 0 && (
									<>
										<span className="text-gray-300">:</span>
										{(form.subUnitObjects as { id: string; name: string }[]).map((s) => (
											<Badge key={s.id} className="bg-[#E6FFFA] text-[#008080] text-xs">
												{s.name}
											</Badge>
										))}
									</>
								)}
							</div>
						</div>

						{/* Divider */}
						<div className="col-span-4 h-px bg-gray-200" />

						{/* Role */}
						<div className={cn(gridItemClass, "col-span-2 sm:col-span-1")}>
							<span className={labelClass}>{t("dialog.reviewJob.role")}</span>
							<span className={valueClass}>{form.roleName}</span>
						</div>

						{/* Years of Experience */}
						<div className={cn(gridItemClass, "col-span-2 sm:col-span-1")}>
							<span className={labelClass}>{t("dialog.reviewJob.years_experiences")}</span>
							<span className={valueClass}>
								{/* {form.minExperienceYear} - {form.maxExperienceYear} Year(s) */}
								{form.minExperienceYear || form.maxExperienceYear
									? `${form.minExperienceYear} - ${form.maxExperienceYear} ${t("dialog.reviewJob.years")}`
									: "-"}
							</span>
						</div>

						{/* สาขาเฉพาะทาง — spans right half, 2 rows */}
						<div className={cn(gridItemClass, "col-span-4 sm:col-span-2 sm:row-span-2")}>
							<span className={labelClass}>
								{t("dialog.reviewJob.specialities_sub_specialities")}
							</span>
							<div className="flex flex-col gap-2 mt-1">
								{((form.specialties as { id: number; name: string }[]) || []).map((specialty) => {
									const subs = (
										(form.subSpecialties as {
											id: number;
											name: string;
											certificationId: number;
										}[]) || []
									).filter((s) => s.certificationId === specialty.id);
									return (
										<div key={specialty.id} className="flex flex-wrap gap-2 items-center">
											<Badge className="bg-[#00A3DA] text-white text-xs">
												{specialty.name}
											</Badge>
											{subs.length > 0 && (
												<>
													<span className="text-gray-300">:</span>
													{subs.map((s) => (
														<Badge
															key={s.id}
															className="bg-[#E0F7FA] text-[#007EA8] text-xs"
														>
															{s.name}
														</Badge>
													))}
												</>
											)}
										</div>
									);
								})}
							</div>
						</div>

						{/* Required Positions */}
						<div className={cn(gridItemClass, "col-span-2 sm:col-span-1")}>
							<span className={labelClass}>{t("dialog.reviewJob.required_positions")}</span>
							<span className={valueClass}>
								{t("dialog.reviewJob.positions", {
									positions: form.requiredPositions,
								})}
							</span>
						</div>

						{/* Wage */}
						<div className={cn(gridItemClass, "col-span-2 sm:col-span-1")}>
							<span className={labelClass}>{t("dialog.reviewJob.wage")}</span>
							<span className={valueClass}>
								{wage}
								{perType[form.wageType]}
							</span>
						</div>
					</div>

					{/* คอลัมน์ขวา (เล็กกว่า): ตั้งค่าการโพสต์ */}
					<div className="grid grid-cols-1 lg:grid-cols-2  col-span-3 gap-6">
						{/* กลุ่มผู้เป้าหมาย */}
						<div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-4">
							<div className={gridItemClass}>
								<div className="flex items-center gap-2 flex-wrap">
									<span className={labelClass}>{t("dialog.reviewJob.target_audience")}</span>

									{form.switchToNextAudience ? (
										<span className="text-[12px] font-medium text-text-gray-blue">
											{t("dialog.reviewJob.wait_time_next_audience_label", {
												minutes: form.publishGroupIntervalMin,
											})}
										</span>
									) : null}
								</div>
								{/* Active loop — primary highlight */}
								<span
									className="self-start mt-1"
									title={t("dialog.reviewJob.active_audience_tooltip", {
										defaultValue: "Currently broadcasting to this audience group",
									})}
								>
									<Badge className="bg-[#E6FFFA] text-[#008080]">
										{form.publishGroupName}
									</Badge>
								</span>
								{/* Original loop — แสดงเฉพาะเมื่อ active != Loop 1 (มี switching log) */}
								{showOriginalAudience && (
									<Badge className="bg-gray-100 text-gray-500 self-start mt-1 border border-gray-200">
										{form.originalPublishGroupName}
									</Badge>
								)}
							</div>
							<div className={gridItemClass}>
								<span className={labelClass}>
									{t("dialog.reviewJob.minimum_candidate_level_required")}
								</span>

								<span className={valueClass}>
									{t("dialog.reviewJob.level")}{" "}
									{form.candidateLevels &&
										form.candidateLevels.map((item: any, index: number) => {
											return (
												<span key={index}>
													{item}
													{form.candidateLevels.length - 1 !== index && ","}
												</span>
											);
										})}
								</span>
							</div>
						</div>

						{/* กำหนดเวลาและเงื่อนไข */}
						{/* {form.postingSchedule === "schedule_posting" &&
							form.scheduleStartDate &&
							form.scheduleStartTime && (
								<div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-4">
									<div className={gridItemClass}>
										<span className={labelClass}>{t("dialog.reviewJob.posting_schedule")}</span>
										<div className="mt-1 flex flex-col gap-1">
											<span className={valueClass}>
												{t("dialog.reviewJob.posting_start_date", {
													date: dayjs(form.scheduleStartDate).format("DD MMM YYYY"),
													time: form.scheduleStartTime,
												})}
											</span>
										</div>
									</div>
								</div>
							)} */}
						{form.isSchedule ? (
							<div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-4">
								<div className={gridItemClass}>
									<span className={labelClass}>{t("dialog.reviewJob.posting_schedule")}</span>
									<div className="mt-1 flex flex-col gap-1">
										<span className={valueClass}>
											{t("dialog.reviewJob.posting_start_date", {
												date: dayjs(form.scheduleStartDate).format("DD MMM YYYY"),
												time: form.scheduleStartTime,
											})}
										</span>
									</div>
								</div>
							</div>
						) : null}
					</div>
				</div>
			</div>
		</div>
	);
};
