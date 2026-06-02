import { useTranslation } from "react-i18next";
import { useEditJobStore } from "../hooks/useEditJobStore";
import { useEditJobForm } from "../hooks/useEditJobForm";
import { ActionInput } from "@components/shared/ActionInput";
import { ActionInputNumber } from "@components/shared/ActionInputNumber";
import { ActionInputArea } from "@components/shared/ActionInputArea";
import { ActionSelect } from "@components/shared/ActionSelect";
import { ActionCheckbox } from "@components/shared/ActionCheckbox";
import { ActionButton } from "@components/shared/ActionButtons";
import { useStore } from "@tanstack/react-form";
import { InlineError } from "@components/ui/InlineError";
import { CurrencyOptions, WageTypeOptions } from "@features/create-job/types";
import { IconReviewBefore } from "@assets/icons/ReviewBefore";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import { useRouter } from "next/router";
import { EditJobReviewDialog } from "./EditJobReviewDialog";
import React from "react";
import { formatDateLong, formatTimeHHMM } from "@libs/utils/formatters";
import { publishGroup } from "@shared/types/packageType";

const EditJobPartTimeForm = () => {
	const { t } = useTranslation("edit_job");
	const router = useRouter();
	const { jobDetail, setForm, setOpenReviewDialog } = useEditJobStore();

	const form = useEditJobForm(
		(data) => {
			setForm(data);
			setOpenReviewDialog(true);
		},
		{
			minWage: jobDetail?.minWage ?? 0,
			maxWage: jobDetail?.maxWage ?? 0,
			currency: jobDetail?.currency ?? "",
			wageType: jobDetail?.wageType ?? "",
			hideCompensation: Boolean(jobDetail?.hideCompensation),
			candidateLevels: jobDetail?.candidateLevels?.map(String) || [],
		},
	);

	const minWage = useStore(form.store, (s) => s.values.minWage);

	const candidateLevelOptions = [
		{
			id: "1",
			label: t("form.target_and_setting.level.level_1.title"),
			description: t("form.target_and_setting.level.level_1.description"),
		},
		{
			id: "2",
			label: t("form.target_and_setting.level.level_2.title"),
			description: t("form.target_and_setting.level.level_2.description"),
		},
		{
			id: "3",
			label: t("form.target_and_setting.level.level_3.title"),
			description: t("form.target_and_setting.level.level_3.description"),
		},
	];

	const publishGroupLabel = jobDetail?.publishGroup
		? publishGroup[jobDetail.publishGroup] || jobDetail.publishGroup
		: "";

	const workDateFormatted = jobDetail?.workDate
		? formatDateLong(new Date(jobDetail.workDate))
		: "";

	const specialtyNames = (jobDetail?.specialties || []).map((s) => s.name).join(", ");

	const subSpecialtyNames = (jobDetail?.specialties || [])
		.flatMap((s) => s.subSpecialties.map((sub) => sub.name))
		.join(", ");

	return (
		<>
			<EditJobReviewDialog />
			<form
				autoComplete="off"
				onSubmit={(event: React.SyntheticEvent<HTMLFormElement>) => {
					event.preventDefault();
					event.stopPropagation();

					form.handleSubmit();
				}}
			>
				{/* Job Details */}
				<div className="border border-text-gray-blue rounded-2xl my-8">
					<div className="bg-nuetral-light-50 rounded-t-2xl py-3 px-4">
						<p className="font-medium text-[14px] text-text-slate-gray">{t("job_details")}</p>
					</div>

					<div className="px-5 xl:px-8 grid grid-cols-12 md:gap-x-4 lg:gap-x-10 gap-y-6 py-6 form-content">
						{/* Job Title (disabled) */}
						<div className="col-span-12 lg:col-span-8">
							<ActionInput
								id="title"
								label={t("form.job_details.job_title")}
								type="text"
								value={jobDetail?.title || ""}
								disabled
								iconError={null}
							/>
						</div>

						{/* Required Positions (disabled) */}
						<div className="col-span-12 md:col-span-8 lg:col-span-4 pt-2">
							<ActionInputNumber
								label={t("form.job_details.required_positions")}
								value={jobDetail?.requiredPositions?.toString() || ""}
								disabled
							/>
						</div>

						{/* Job Description (disabled) */}
						<div className="col-span-12">
							<ActionInputArea
								id="description"
								label={t("form.job_details.job_description")}
								value={jobDetail?.description || ""}
								disabled
								maxLength={500}
							/>
						</div>

						{/* Time & schedule (disabled) */}
						<div className="col-span-12 xl:col-span-6 grid grid-cols-12 md:gap-x-3 lg:gap-x-4 gap-y-4">
							<div className="col-span-12 font-medium text-[14px]">
								{t("form.job_details.time_schedule")}
							</div>

							{/* Work Date */}
							<div className="col-span-12 md:col-span-6 -mt-3">
								<ActionInput
									label={t("form.job_details.work_date")}
									value={workDateFormatted}
									disabled
									iconError={null}
								/>
							</div>

							{/* Shift Type */}
							<div className="col-span-12 md:col-span-6 -mt-3">
								<ActionInput
									label={t("form.job_details.shift_type")}
									value={jobDetail?.shiftType?.name || ""}
									disabled
									iconError={null}
								/>
							</div>

							{/* Start Time */}
							<div className="col-span-12">
								<ActionInput
									label={t("form.job_details.start_time")}
									value={jobDetail?.startTime || ""}
									disabled
									iconError={null}
								/>
							</div>

							{/* End Time */}
							<div className="col-span-12">
								<ActionInput
									label={t("form.job_details.end_time")}
									value={jobDetail?.endTime || ""}
									disabled
									iconError={null}
								/>
							</div>
						</div>

						{/* Compensation (EDITABLE) */}
						<div className="col-span-12 xl:col-span-6 grid grid-cols-12 md:gap-x-3 lg:gap-x-4 gap-y-4">
								<div className="col-span-12 font-medium text-[14px]">
									{t("form.job_details.compensation")}
								</div>

								{/* Minimum Wage */}
								<div className="col-span-12 md:col-span-6">
									<form.Field name="minWage">
										{(field) => (
											<ActionInputNumber
												label={t("form.job_details.minimum_wage")}
												placeholder={t("placeholder.job_details.minimum_wage")}
												value={field.state.value}
												onChange={(e) => field.handleChange(Number(e.target.value))}
												min={0}
												required
												showOnKeyDownUp={false}
												hasError={field.state.meta.errors?.length > 0}
												errorMessage={field.state.meta.errors?.[0]?.message}
											/>
										)}
									</form.Field>
								</div>

								{/* Maximum Wage */}
								<div className="col-span-12 md:col-span-6">
									<form.Field name="maxWage">
										{(field) => (
											<ActionInputNumber
												label={t("form.job_details.maximum_wage")}
												placeholder={t("placeholder.job_details.maximum_wage")}
												value={field.state.value}
												onChange={(e) => field.handleChange(Number(e.target.value))}
												min={minWage}
												required
												showOnKeyDownUp={false}
												hasError={field.state.meta.errors?.length > 0}
												errorMessage={field.state.meta.errors?.[0]?.message}
											/>
										)}
									</form.Field>
								</div>

								<div className="col-span-12 grid grid-cols-12 gap-x-4 gap-y-4">
									{/* Currency */}
									<div className="col-span-6 [@media(min-width:1024px)]:col-span-4 lg:col-span-5">
										<form.Field name="currency">
											{(field) => (
												<ActionSelect
													label={t("form.job_details.currency")}
													value={field.state.value}
													onValueChange={(e) => field.handleChange(e)}
													options={CurrencyOptions}
													placeholder={t("placeholder.job_details.currency")}
													required
													hasError={field.state.meta.errors?.length > 0}
													errorMessage={field.state.meta.errors?.[0]?.message}
												/>
											)}
										</form.Field>
									</div>

									{/* Wage Type */}
									<div className="col-span-6 [@media(min-width:1024px)]:col-span-4 lg:col-span-5">
										<form.Field name="wageType">
											{(field) => (
												<ActionSelect
													label={t("form.job_details.wage_type")}
													value={field.state.value}
													onValueChange={(e) => field.handleChange(e)}
													options={WageTypeOptions}
													placeholder={t("placeholder.job_details.wage_type")}
													required
													hasError={field.state.meta.errors?.length > 0}
													errorMessage={field.state.meta.errors?.[0]?.message}
												/>
											)}
										</form.Field>
									</div>

									{/* Don't show compensation in job details */}
									<div className="col-span-12">
										<form.Field name="hideCompensation">
											{(field) => (
												<ActionCheckbox
													id="hideCompensation"
													label={t("form.job_details.dont_show_job_details")}
													onCheckedChange={(checked) => field.handleChange(Boolean(checked))}
													checked={field.state.value}
												/>
											)}
										</form.Field>
									</div>
								</div>
						</div>

						{/* Role & Experiences (disabled) */}
						<div className="col-span-12 grid grid-cols-12 md:gap-x-3 lg:gap-x-4 gap-y-4">
							<div className="col-span-12 font-medium text-[14px]">
								{t("form.job_details.role_experiences")}
							</div>

							{/* Role */}
							<div className="col-span-12 md:col-span-6">
								<ActionInput
									label={t("form.job_details.role")}
									value={jobDetail?.role?.name || ""}
									disabled
									iconError={null}
								/>
							</div>

							{/* Years of Experience */}
							<div className="col-span-12 md:col-span-6">
								<ActionInput
									label={t("form.job_details.years_experience")}
									value={
										jobDetail?.minExperienceYear || jobDetail?.maxExperienceYear
											? `${jobDetail?.minExperienceYear} - ${jobDetail?.maxExperienceYear} ${t("form.job_details.years")}`
											: "-"
									}
									disabled
									iconError={null}
								/>
							</div>

							{/* Specialty (disabled) */}
							<div className="col-span-12 md:col-span-6">
								<ActionInput
									label={t("form.job_details.specialty")}
									value={specialtyNames}
									disabled
									iconError={null}
								/>
							</div>

							{/* Sub-Specialty (disabled) */}
							<div className="col-span-12 md:col-span-6">
								<ActionInput
									label={t("form.job_details.sub_specialty")}
									value={subSpecialtyNames}
									disabled
									iconError={null}
								/>
							</div>
						</div>

						{/* Working Unit (disabled) */}
						<div className="col-span-12 grid grid-cols-12 md:gap-x-3 lg:gap-x-4 gap-y-4">
							<div className="col-span-12 font-medium text-[14px]">
								{t("form.job_details.working_unit")}
							</div>

							{/* Unit Type */}
							<div className="col-span-12">
								<ActionInput
									label={t("form.job_details.unit_type")}
									value={jobDetail?.department?.unitType || ""}
									disabled
									iconError={null}
								/>
							</div>

							{/* Unit */}
							<div className="col-span-12 md:col-span-6">
								<ActionInput
									label={t("form.job_details.unit")}
									value={jobDetail?.workingUnit || ""}
									disabled
									iconError={null}
								/>
							</div>
						</div>
					</div>
				</div>

				{/* Target Audience & Setting */}
				<div className="border border-text-gray-blue rounded-2xl my-8">
					<div className="bg-nuetral-light-50 rounded-t-2xl py-3 px-4">
						<p className="font-medium text-[14px] text-text-slate-gray">
							{t("target_and_setting.title")}{" "}
							<span className="text-text-gray-blue">{t("target_and_setting.description")}</span>
						</p>
					</div>

					<div className="px-5 xl:px-8 grid grid-cols-12 md:gap-x-4 lg:gap-x-10 gap-y-6 py-6 form-content">
						{/* Target Audience (disabled display) */}
						<div className="col-span-12">
							<ActionInput
								label={t("target_and_setting.title")}
								value={publishGroupLabel}
								disabled
								iconError={null}
							/>

							{jobDetail?.switchToNextAudience ? (
								<div className="mt-4">
									<ActionCheckbox
										id="switchToNextAudience"
										label={t("form.target_and_setting.switch_audience_unfilled")}
										checked={true}
										disabled
									/>
									{jobDetail.publishGroupIntervalMin > 0 && (
										<p className="mt-2 text-text-gray-blue text-[12px] font-normal ml-7">
											{t("form.target_and_setting.wait_time_minutes", {
												minutes: jobDetail.publishGroupIntervalMin,
											})}
										</p>
									)}
								</div>
							) : null}
						</div>

						{/* Candidate Level Required (EDITABLE) */}
						<div className="col-span-12">
							<div className="space-y-4">
								<p className="text-text-gray-body font-medium text-[14px]">
									{t("form.target_and_setting.minimum_candidate_level_required")}
								</p>

								<form.Field name="candidateLevels">
									{(field) => {
										const currentValues = (field.state.value as string[]) || [];

										return (
											<div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
												{candidateLevelOptions.map((level) => {
													const isChecked = currentValues.includes(level.id);

													return (
														<ActionCheckbox
															key={level.id}
															id={`level-${level.id}`}
															label={level.label}
															description={level.description}
															checked={isChecked}
															onCheckedChange={(checked) => {
																let nextValue = checked
																	? [...currentValues, level.id]
																	: currentValues.filter((id) => id !== level.id);

																nextValue = nextValue.sort((a, b) =>
																	a.localeCompare(b, undefined, { numeric: true }),
																);

																field.handleChange(nextValue);
															}}
															className="items-start p-1"
														/>
													);
												})}

												{field.state.meta.errors?.[0]?.message && (
													<InlineError
														errorMessage={field.state.meta.errors?.[0]?.message}
														icon={null}
													/>
												)}
											</div>
										);
									}}
								</form.Field>
							</div>
						</div>

						{/* Posting Schedule (disabled display) */}
						<div className="col-span-12 sm:col-span-6">
							<div className="mb-2">
								<p className="text-text-gray-body font-medium text-[14px]">
									{t("posting_schedule")}
								</p>
							</div>
							<p className="text-[14px] text-text-gray-body">
								{jobDetail?.isSchedule
									? t("form.target_and_setting.posting_schedule.schedule_later")
									: t("form.target_and_setting.posting_schedule.instant_posting")}
							</p>
							{jobDetail?.isSchedule ? (
								<p className="text-[13px] text-text-gray-blue mt-1">
									{t("form.target_and_setting.posting_schedule.start_date", {
										date: formatDateLong(new Date(jobDetail.scheduleStartAt)),
										time: formatTimeHHMM(new Date(jobDetail.scheduleStartAt)),
									})}
								</p>
							) : null}
						</div>
					</div>
				</div>

				{/* Footer Buttons */}
				<div className="hidden sm:flex flex-row justify-between items-center">
					<ActionButton
						className="pr-5!"
						variant={"primaryOutline"}
						onClick={() => {
							router.back();
						}}
					>
						<KeyboardArrowLeftIcon />
						{t("button.back")}
					</ActionButton>

					<div className="flex flex-row">
						<ActionButton className="bg-primary-dark-blue-2! px-4" type="submit">
							<IconReviewBefore />
							{t("button.review_before_submit")}
						</ActionButton>
					</div>
				</div>

				<div className="flex sm:hidden flex-col">
					<ActionButton className="bg-primary-dark-blue-2! px-4" type="submit">
						<IconReviewBefore />
						{t("button.review_before_submit")}
					</ActionButton>

					<div className="flex flex-row items-center justify-around mt-4">
						<ActionButton
							className="pr-5!"
							variant={"primaryOutline"}
							onClick={() => {
								router.back();
							}}
						>
							<KeyboardArrowLeftIcon />
							{t("button.back")}
						</ActionButton>
					</div>
				</div>
			</form>
		</>
	);
};

EditJobPartTimeForm.displayName = "EditJobPartTimeForm";

export { EditJobPartTimeForm };
