import { useTranslation } from "react-i18next";
import { usePackagePartTimeQuery } from "../hooks/usePackagePartTimeQuery";
import { useUserContextStore } from "@stores/userContext";
import { useRouter, useSearchParams } from "next/navigation";
import { useCreateJobStore } from "../hooks/useCreateJobStore";
import React from "react";
import { useCreateJobForm } from "../hooks/useCreateJobForm";
import { ActionSelect } from "@components/shared/ActionSelect";
import { ActionInput } from "@components/shared/ActionInput";
import { ActionInputNumber } from "@components/shared/ActionInputNumber";
import { ActionInputArea } from "@components/shared/ActionInputArea";
import { ActionInputDate } from "@components/shared/ActionInputDate";
import { ActionInputTime } from "@components/shared/ActionInputTime";
import { ActionSelectMulti } from "@components/shared/ActionSelectMulti";
import { CurrencyOptions, MinutesOptions, WageTypeOptions } from "../types";
import { ActionCheckbox } from "@components/shared/ActionCheckbox";
import {
	LoopRadioComplex,
	RadioLoopOptionComplex,
} from "@features/create-job/components/LoopRadioGroup";
import { ActionRadioComplex, RadioOptionComplex } from "@components/shared/ActionRadioGroup";
import { useStore } from "@tanstack/react-form";
import { ActionButton } from "@components/shared/ActionButtons";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import RefreshIcon from "@mui/icons-material/Refresh";
import { IconReviewBefore } from "@assets/icons/ReviewBefore";
import { LoadingSpin } from "@components/ui/LoadingSpin";
import { useDepartmentDropdownQuery } from "../hooks/useDepartmentDropdown";
import { useRolesOccupationCreateQuery } from "../hooks/useRolesOccupationQuery";
import { useYearsExperienceQuery } from "../hooks/useYearsExperienceQuery";
import { useSpecialtiesQuery } from "../hooks/useSpecialtiesQuery";
import { useSubSpecialtiesQuery } from "../hooks/useSubSpecialtiesQuery";
import { CreateJobReviewDialog } from "./CreateJobReviewDialog";
import { InlineError } from "@components/ui/InlineError";
import { Roles } from "@shared/types/roles";
import { useRequireRoles } from "@hooks/useRequireRoles";
import { useShiftTypesDropdownQuery } from "../hooks/useShiftTypes";
import { useDepartmentCategoriesQuery } from "../hooks/useDepartmentCategoriesQuery";
import { useDepartmentSubCategoriesQuery } from "../hooks/useDepartmentSubCategoriesQuery";
import { useUnitTypesQuery } from "../hooks/useUnitTypesQuery";

const CreateJobPartTimeForm = () => {
	const { t } = useTranslation("create_job");
	const search = useSearchParams();
	const userContextStore = useUserContextStore();
	const facilityPackageId = search.get("facilityPackageId");
	const router = useRouter();
	const facilityId = Number(userContextStore.facilityId);
	const { isAllowed: isPartnerAdmin } = useRequireRoles([Roles.PARTNER_ADMIN], false);
	const { setPackagePartTime, setForm: setFormCreateJobStore, setOpenReviewDialog } = useCreateJobStore();

	const form = useCreateJobForm((data) => {
		setFormCreateJobStore(data);
		setOpenReviewDialog(true);
	});

	const loopRedio = useStore(form.store, (s) => s.values.publishGroup);
	const postingScheduleRedio = useStore(form.store, (s) => s.values.postingSchedule);
	const minWage = useStore(form.store, (s) => s.values.minWage);
	const switchToNextAudience = useStore(form.store, (s) => s.values.switchToNextAudience);
	const department = useStore(form.store, (s) => s.values.department);
	const roleId = useStore(form.store, (s) => s.values.roleId);
	const selectedUnit = useStore(form.store, (s) => s.values.unit);
	const selectedSubUnit = useStore(form.store, (s) => s.values.subUnit);
	const selectedUnitType = useStore(form.store, (s) => s.values.unitType);
	const selectedDepartmentName = useStore(form.store, (s) => s.values.departmentName);
	const selectedSpecialties = useStore(form.store, (s) => s.values.specialties);

	React.useEffect(() => {
		setFormCreateJobStore(form.store.state.values);
	}, [selectedDepartmentName, selectedUnitType, selectedUnit, selectedSubUnit]);

	const { data: packagePartTime, isLoading: isLoadingPackage } = usePackagePartTimeQuery(
		facilityId,
		Number(facilityPackageId),
		Boolean(facilityPackageId),
	);

	const { data: departments, isLoading: isLoadingDepartment } =
		useDepartmentDropdownQuery(facilityId);

	const { data: roles, isLoading: isLoadingRoles } = useRolesOccupationCreateQuery();

	const {
		data: shiftTypes,
		isLoading: isLoadingShiftTypes,
		refetch: refetchShiftTypes,
	} = useShiftTypesDropdownQuery(facilityId, department);

	const { data: yearsExperience, isLoading: isLoadingYearsExperience } = useYearsExperienceQuery();

	const { data: specialtyOptions, isLoading: isLoadingSpecialties } = useSpecialtiesQuery(roleId);
	const { data: subSpecialtyOptions, isLoading: isLoadingSubSpecialties } = useSubSpecialtiesQuery(
		selectedSpecialties.map((s) => s.id),
	);

	const { data: unitTypeOptions } = useUnitTypesQuery();
	const { data: unitOptions } = useDepartmentCategoriesQuery(roleId);
	const { data: subUnitOptions, isLoading: isLoadingSubUnits } = useDepartmentSubCategoriesQuery(selectedUnit);

	const filteredRoles = React.useMemo(() => {
		if (loopRedio !== "system" || !packagePartTime?.allowedRoleIds?.length) return roles;
		return roles.filter((r) => packagePartTime.allowedRoleIds.includes(Number(r.value)));
	}, [loopRedio, roles, packagePartTime?.allowedRoleIds]);

	const isEverythingLoading =
		isLoadingPackage || isLoadingDepartment || isLoadingRoles || isLoadingYearsExperience;

	const loopOptions: RadioLoopOptionComplex[] = React.useMemo(
		() => [
			{
				id: "hospital",
				label: t("form.target_and_setting.loop_1.title"),
				labelText: t("form.target_and_setting.loop_1.title"),
				description: t("form.target_and_setting.loop_1.description"),
				value: "hospital",
			},
			{
				id: "part_time",
				label: t("form.target_and_setting.loop_2.title"),
				labelText: t("form.target_and_setting.loop_2.title"),
				description: t("form.target_and_setting.loop_2.description"),
				value: "part_time",
				content:
					switchToNextAudience && loopRedio !== "part_time" && loopRedio !== "system" ? (
						<div className="-mt-3">
							<p className="text-text-gray-body! text-[12px]! font-normal!">
								({t("form.target_and_setting.loop_2.start")})
							</p>
						</div>
					) : undefined,
			},
			{
				id: "system",
				label: (
					<>
						<p>{t("form.target_and_setting.loop_3.title")}</p>
						<span className="text-orange-500">
							({t("form.target_and_setting.loop_3.credit", { credit: 1, person: 1 })})
						</span>
					</>
				),
				labelText: t("form.target_and_setting.loop_3.title"),
				disabled: isPartnerAdmin ? (facilityPackageId ? false : true) : false,
				description: t("form.target_and_setting.loop_3.description"),
				value: "system",
				content:
					switchToNextAudience && loopRedio !== "system" ? (
						<div className="-mt-3">
							<p className="text-text-gray-body! text-[12px]! font-normal!">(Waiting)</p>
						</div>
					) : undefined,
			},
		],
		[loopRedio, switchToNextAudience, t, facilityPackageId],
	);

	const postingSchedule: RadioOptionComplex[] = [
		{
			id: "1",
			label: t("form.target_and_setting.posting_schedule.redio.instant_posting"),
			value: "instant_posting",
		},
		{
			id: "2",
			label: t("form.target_and_setting.posting_schedule.redio.schedule_later"),
			value: "schedule_posting",
		},
	];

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

	React.useEffect(() => {
		if (!isEverythingLoading && departments && departments.length === 1) {
			const firstDeptValue = `${departments[0].value}`;
			const firstDeptLabel = `${departments[0].label}`;

			if (department !== firstDeptValue) {
				form.setFieldValue("department", firstDeptValue);
				form.setFieldValue("departmentName", firstDeptLabel);
			}
		}

		// จัดการ Package
		if (!isEverythingLoading && packagePartTime) {
			setPackagePartTime(packagePartTime);
			form.setFieldValue("facilityPackageId", packagePartTime.id);
		} else {
			setPackagePartTime(null);
			form.setFieldValue("facilityPackageId", null);
		}

		form.setFieldValue("publishGroupName", loopOptions[0].label as string);
	}, [packagePartTime, departments, isEverythingLoading, loopOptions]);

	if (isEverythingLoading) {
		return (
			<div className="flex justify-center items-start h-screen pt-20">
				<LoadingSpin className="h-10 w-10 sm:h-14 sm:w-14 md:h-16 md:w-16 lg:h-20 lg:w-20 text-text-primary" />
			</div>
		);
	}

	return (
		<>
			<CreateJobReviewDialog />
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
						{/* Department */}
						{isPartnerAdmin && (
							<div className="col-span-12 lg:col-span-8">
								<form.Field name="department">
									{(field) => (
										<ActionSelect
											label={t("form.job_details.department")}
											value={field.state.value}
											onValueChange={(e) => {
												if (e) {
													field.handleChange(e);
													const name = departments.filter((dept) => dept.value === e);
													form.setFieldValue("departmentName", name[0].label);

													if (shiftTypes.length) {
														form.setFieldValue("shiftType", "");
														form.setFieldValue("startTime", "");
														form.setFieldValue("endTime", "");
													}
												}
											}}
											options={departments}
											placeholder={t("placeholder.job_details.department")}
											required
											hasError={field.state.meta.errors?.[0]?.message}
											errorMessage={field.state.meta.errors?.[0]?.message}
										/>
									)}
								</form.Field>
							</div>
						)}

						{/* Job Title */}
						<div className="col-span-12 lg:col-span-8">
							<form.Field name="title">
								{(field) => (
									<ActionInput
										id="title"
										label={t("form.job_details.job_title")}
										placeholder={t("placeholder.job_details.job_title")}
										type="text"
										errorMessage={field.state.meta.errors?.[0]?.message}
										hasError={field.state.meta.errors?.length > 0}
										onChange={(e) => field.handleChange(e.target.value)}
										value={field.state.value}
										iconError={null}
										required
									/>
								)}
							</form.Field>
						</div>

						{/* Required Positions * */}
						<div className="col-span-12 md:col-span-8 lg:col-span-4 pt-2">
							<form.Field name="requiredPositions">
								{(field) => (
									<ActionInputNumber
										label={t("form.job_details.required_positions")}
										placeholder={t("placeholder.job_details.required_positions")}
										value={field.state.value}
										onChange={(e) => field.handleChange(e.target.value)}
										min={1}
										max={packagePartTime?.creditsTotal === -1 ? undefined : packagePartTime?.creditsRemaining || undefined}
										required
										errorMessage={field.state.meta.errors?.[0]?.message}
										hasError={field.state.meta.errors?.length > 0}
									/>
								)}
							</form.Field>
						</div>

						{/* Job Description * */}
						<div className="col-span-12">
							<form.Field name="description">
								{(field) => (
									<ActionInputArea
										id="description"
										label={t("form.job_details.job_description")}
										placeholder={t("placeholder.job_details.job_description")}
										onChange={(e) => field.handleChange(e.target.value)}
										value={field.state.value}
										required
										hasError={field.state.meta.errors?.length > 0}
										errorMessage={field.state.meta.errors?.[0]?.message}
										maxLength={500}
									/>
								)}
							</form.Field>
						</div>

						{/* Time & schedule */}
						<div className="col-span-12 xl:col-span-6 grid grid-cols-12 md:gap-x-3 lg:gap-x-4 gap-y-4">
							<div className="col-span-12 font-medium text-[14px]">
								{t("form.job_details.time_schedule")}
							</div>

							{/* Work Date */}
							<div className="col-span-12 md:col-span-6 -mt-3">
								<form.Field name="workDate">
									{(field) => (
										<ActionInputDate
											label={t("form.job_details.work_date")}
											placeholder={t("placeholder.job_details.work_date")}
											value={field.state.value as string}
											onChange={(e) => field.handleChange(e.target.value)}
											min={new Date().toISOString().split("T")[0]}
											required
											errorMessage={field.state.meta.errors?.[0]?.message}
											hasError={field.state.meta.errors?.length > 0}
										/>
									)}
								</form.Field>
							</div>

							{/* Shift Type */}
							<div className="col-span-12 md:col-span-6 -mt-3">
								<form.Field name="shiftType">
									{(field) => (
										<ActionSelect
											label={t("form.job_details.shift_type")}
											placeholder={t("placeholder.job_details.shift_type")}
											value={field.state.value}
											onValueChange={(e) => {
												field.handleChange(e);
												const selectedOption = shiftTypes.find((opt) => opt.value === e);
												form.setFieldValue("startTime", selectedOption?.startTime);
												form.setFieldValue("endTime", selectedOption?.endTime);
											}}
											options={shiftTypes}
											required
											hasError={field.state.meta.errors?.length > 0}
											errorMessage={field.state.meta.errors?.[0]?.message}
										/>
									)}
								</form.Field>
							</div>

							{/* Start Time */}
							<div className="col-span-12">
								<form.Field name="startTime">
									{(field) => (
										<ActionInputTime
											label={t("form.job_details.start_time")}
											placeholder={t("placeholder.job_details.start_time")}
											value={field.state.value}
											readOnly
											onChange={(e) => field.handleChange(e.target.value)}
											required
											hasError={field.state.meta.errors?.length > 0}
											errorMessage={field.state.meta.errors?.[0]?.message}
										/>
									)}
								</form.Field>
							</div>

							{/* End Time */}
							<div className="col-span-12">
								<form.Field name="endTime">
									{(field) => (
										<ActionInputTime
											label={t("form.job_details.end_time")}
											placeholder={t("placeholder.job_details.end_time")}
											value={field.state.value}
											readOnly
											onChange={(e) => field.handleChange(e.target.value)}
											required
											hasError={field.state.meta.errors?.length > 0}
											errorMessage={field.state.meta.errors?.[0]?.message}
										/>
									)}
								</form.Field>
							</div>
						</div>

						{/* Compensation */}
						<div className="col-span-12 xl:col-span-6 grid grid-cols-12 md:gap-x-3 lg:gap-x-4 gap-y-4">
								<div className="col-span-12 font-medium text-[14px]">
									{t("form.job_details.compensation")}
								</div>

								{/* Minimum Salary */}
								<div className="col-span-12 md:col-span-6">
									<form.Field name="minWage">
										{(field) => (
											<ActionInputNumber
												label={t("form.job_details.minimum_wage")}
												placeholder={t("placeholder.job_details.minimum_wage")}
												value={field.state.value}
												onChange={(e) => field.handleChange(e.target.value)}
												min={0}
												required
												showOnKeyDownUp={false}
												hasError={field.state.meta.errors?.length > 0}
												errorMessage={field.state.meta.errors?.[0]?.message}
											/>
										)}
									</form.Field>
								</div>

								{/* Maximum Salary */}
								<div className="col-span-12 md:col-span-6">
									<form.Field name="maxWage">
										{(field) => (
											<ActionInputNumber
												label={t("form.job_details.maximum_wage")}
												placeholder={t("placeholder.job_details.maximum_wage")}
												value={field.state.value}
												onChange={(e) => field.handleChange(e.target.value)}
												min={`${Number(minWage)}`}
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
									<div className="col-span-6  [@media(min-width:1024px)]:col-span-4 lg:col-span-5">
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

									{/* Don’t show compensation in job details */}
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

						{/* Role & Experiences */}
						<div className="col-span-12 grid grid-cols-12 md:gap-x-3 lg:gap-x-4 gap-y-4">
							<div className="col-span-12 font-medium text-[14px]">
								{t("form.job_details.role_experiences")}
							</div>

							{/* Role */}
							<div className="col-span-12 md:col-span-6">
								<form.Field name="roleId">
									{(field) => (
										<ActionSelect
											label={t("form.job_details.role")}
											value={field.state.value}
											onValueChange={(e) => {
												if (e) {
													field.handleChange(e);
													const name = roles.filter((role) => role.value === e);
													form.setFieldValue("roleName", name[0].label);
													form.setFieldValue("specialties", []);
													form.setFieldValue("subSpecialties", []);
												}
											}}
											options={filteredRoles}
											placeholder={t("placeholder.job_details.role")}
											required
											hasError={field.state.meta.errors?.length > 0}
											errorMessage={field.state.meta.errors?.[0]?.message}
										/>
									)}
								</form.Field>
							</div>

							{/* Years of Experience */}
							<div className="col-span-12 md:col-span-6">
								<form.Field name="yearsExperience">
									{(field) => (
										<ActionSelect
											label={t("form.job_details.years_experience")}
											value={field.state.value}
											onValueChange={(e) => {
												field.handleChange(e);
												const parts = e.split("-");
												form.setFieldValue("minExperienceYear", parseInt(parts[0] ?? "0", 10) || 0);
												form.setFieldValue("maxExperienceYear", parseInt(parts[1] ?? parts[0] ?? "0", 10) || 0);
											}}
											options={yearsExperience}
											placeholder={t("placeholder.job_details.years_experience")}
											required
											hasError={field.state.meta.errors?.length > 0}
											errorMessage={field.state.meta.errors?.[0]?.message}
										/>
									)}
								</form.Field>
							</div>

							{/* Specialty */}
							<div className="col-span-12 md:col-span-6">
								<form.Field name="specialties">
									{(field) => (
										<ActionSelectMulti
											label={t("form.job_details.specialty")}
											options={specialtyOptions}
											isLoading={isLoadingSpecialties}
											disabled={!roleId}
											selectedValues={field.state.value.map((s) => String(s.id))}
											onValueChange={(selectedIds) => {
												const next = selectedIds.map((id) => {
													const found = specialtyOptions.find((o) => o.value === id);
													return { id: Number(id), name: found?.label ?? id };
												});
												field.handleChange(next);
												const nextSpecialtyIds = new Set(selectedIds.map(Number));
												const currentSubs = form.getFieldValue("subSpecialties");
												const validSubs = currentSubs.filter((s) => nextSpecialtyIds.has(s.certificationId));
												if (validSubs.length !== currentSubs.length) {
													form.setFieldValue("subSpecialties", validSubs);
												}
											}}
											required
											hasError={field.state.meta.errors?.length > 0}
											errorMessage={field.state.meta.errors?.[0]?.message}
										/>
									)}
								</form.Field>
							</div>

							{/* Sub-Specialty */}
							<div className="col-span-12 md:col-span-6">
								<form.Field name="subSpecialties">
									{(field) => (
										<ActionSelectMulti
											label={t("form.job_details.sub_specialty")}
											options={subSpecialtyOptions}
											isLoading={isLoadingSubSpecialties}
											disabled={selectedSpecialties.length === 0}
											selectedValues={field.state.value.map((s) => String(s.id))}
											onValueChange={(selectedIds) => {
												const next = selectedIds.map((id) => {
													const found = subSpecialtyOptions.find((o) => o.value === id);
													return { id: Number(id), name: found?.label ?? id, certificationId: found?.certificationId ?? 0 };
												});
												field.handleChange(next);
											}}
											hasError={field.state.meta.errors?.length > 0}
											errorMessage={field.state.meta.errors?.[0]?.message}
										/>
									)}
								</form.Field>
							</div>
						</div>

						{/* Working Unit (full width) */}
						<div className="col-span-12 grid grid-cols-12 md:gap-x-3 lg:gap-x-4 gap-y-4">
							<div className="col-span-12 font-medium text-[14px]">
								{t("form.job_details.working_unit")}
							</div>

							{/* Unit Type */}
							<div className="col-span-12">
								<form.Field name="unitType">
									{(field) => (
										<ActionSelect
											label={t("form.job_details.unit_type")}
											value={field.state.value}
											onValueChange={(e) => field.handleChange(e)}
											options={unitTypeOptions}
											placeholder={t("placeholder.job_details.unit_type")}
											required
											hasError={field.state.meta.errors?.length > 0}
											errorMessage={field.state.meta.errors?.[0]?.message}
										/>
									)}
								</form.Field>
							</div>

							{/* Unit */}
							<div className="col-span-12 md:col-span-6">
								<form.Field name="unit">
									{(field) => (
										<ActionSelect
											label={t("form.job_details.unit")}
											value={field.state.value}
											onValueChange={(e) => {
												field.handleChange(e);
												form.setFieldValue("subUnit", []);
												form.setFieldValue("subUnitObjects", []);
												const found = unitOptions.find((o) => o.value === e);
												form.setFieldValue("unitName", found?.label ?? "");
											}}
											options={unitOptions}
											placeholder={t("placeholder.job_details.unit")}
										/>
									)}
								</form.Field>
							</div>

							{/* Sub-Unit */}
							<div className="col-span-12 md:col-span-6">
								<form.Field name="subUnit">
									{(field) => (
										<ActionSelectMulti
											label={t("form.job_details.sub_unit")}
											options={subUnitOptions}
											isLoading={isLoadingSubUnits}
											disabled={!selectedUnit}
											selectedValues={field.state.value}
											onValueChange={(e) => {
												field.handleChange(e);
												const objs = e.map((id) => {
													const found = subUnitOptions.find((o) => o.value === id);
													return { id, name: found?.label ?? id };
												});
												form.setFieldValue("subUnitObjects", objs);
											}}
											placeholder={t("placeholder.job_details.sub_unit")}
										/>
									)}
								</form.Field>
							</div>
						</div>
					</div>
				</div>

				{/* Target Audience & Setting  */}
				<div className="border border-text-gray-blue rounded-2xl my-8">
					<div className="bg-nuetral-light-50 rounded-t-2xl py-3 px-4">
						<p className="font-medium text-[14px] text-text-slate-gray">
							{t("target_and_setting.title")}{" "}
							<span className="text-text-gray-blue">{t("target_and_setting.description")}</span>
						</p>
					</div>

					{/* Target Audience */}
					<div className="px-5 xl:px-8 grid grid-cols-12 md:gap-x-4 lg:gap-x-10 gap-y-6 py-6 form-content">
						{/* Loop */}
						<div className="col-span-12">
							<form.Field name="publishGroup">
								{(field) => (
									<LoopRadioComplex
										options={loopOptions}
										value={field.state.value}
										onValueChange={(e) => {
											field.handleChange(e);

											const selectedOption = loopOptions.find((opt) => opt.value === e);
											if (selectedOption?.labelText) {
												form.setFieldValue("publishGroupName", selectedOption.labelText);
											}
										}}
									/>
								)}
							</form.Field>

							{(loopRedio === "hospital" || loopRedio === "part_time") && (
								<form.Field name="switchToNextAudience">
									{(field) => (
										<ActionCheckbox
											className="mt-4"
											id="switchToNextAudience"
											label={t("form.target_and_setting.switch_audience_unfilled")}
											onCheckedChange={(checked) => {
												field.handleChange(Boolean(checked));
												Boolean(!checked) && form.resetField("waitTimeNextAudience");
											}}
											checked={field.state.value}
										/>
									)}
								</form.Field>
							)}

							{(loopRedio === "hospital" || loopRedio === "part_time") && switchToNextAudience && (
								<div className="flex flex-col gap-2 mt-4 lg:max-w-[calc(33.333%-0.667rem)]">
									<form.Field name="waitTimeNextAudience">
										{(field) => (
											<ActionSelect
												label={t("form.target_and_setting.loop_1.wait_time_next_audience.title")}
												placeholder={t(
													"placeholder.target_and_setting.loop_1.wait_time_next_audience.title",
												)}
												value={field.state.value}
												onValueChange={(e) => field.handleChange(e)}
												options={MinutesOptions}
												required
												hasError={field.state.meta.errors?.length > 0}
												errorMessage={field.state.meta.errors?.[0]?.message}
											/>
										)}
									</form.Field>

									<p className="font-normal text-[12px] text-text-gray-blue">
										{t("form.target_and_setting.loop_1.wait_time_next_audience.description")}
									</p>
								</div>
							)}
						</div>

						{/* Level */}
						<div className="col-span-12">
							<div className="space-y-4">
								<p className="text-text-gray-body font-medium text-[14px]">
									{t("form.target_and_setting.minimum_candidate_level_required")}{" "}
									<span className="text-red-500">*</span>
								</p>

								<form.Field name="candidateLevels">
									{(field) => {
										const currentValues = field.state.value ?? [];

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
															// ปรับแต่งสไตล์ให้ตรงตามรูปภาพ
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

						{/* Posting Schedule */}
						<div className="col-span-12 sm:col-span-6">
							<div className="mb-2">
								<p className="text-text-gray-body font-medium text-[14px]">
									{t("posting_schedule")}
								</p>
							</div>

							<form.Field name="postingSchedule">
								{(field) => (
									<ActionRadioComplex
										classNameRadioGroupPrimitive="gap-3"
										options={postingSchedule}
										value={field.state.value}
										onValueChange={(e) => {
											field.handleChange(e);
											if (e === "instant_posting") {
												form.setFieldValue("scheduleStartDate", new Date().toISOString());
												form.setFieldValue(
													"scheduleStartTime",
													`${new Date().getHours()}:${new Date().getMinutes()}`,
												);
											} else {
												form.setFieldValue("scheduleStartDate", "");
												form.setFieldValue("scheduleStartTime", "");
											}
										}}
									/>
								)}
							</form.Field>

							{postingScheduleRedio === "schedule_posting" && (
								<div className="grid grid-cols-12 gap-4 mt-4">
									<div className="col-span-6">
										<form.Field name="scheduleStartDate">
											{(field) => (
												<ActionInputDate
													label={t("form.job_details.work_date")}
													placeholder={t("placeholder.job_details.work_date")}
													value={field.state.value as string}
													onChange={(e) => field.handleChange(e.target.value)}
													min={new Date().toISOString().split("T")[0]}
													required
													hasError={field.state.meta.errors?.length > 0}
													errorMessage={field.state.meta.errors?.[0]?.message}
												/>
											)}
										</form.Field>
									</div>

									<div className="col-span-6">
										<form.Field name="scheduleStartTime">
											{(field) => (
												<ActionInputTime
													label={t("form.job_details.start_time")}
													placeholder={t("placeholder.job_details.start_time")}
													value={field.state.value}
													onChange={(e) => field.handleChange(e.target.value)}
													required
													hasError={field.state.meta.errors?.length > 0}
													errorMessage={field.state.meta.errors?.[0]?.message}
												/>
											)}
										</form.Field>
									</div>
								</div>
							)}
						</div>
					</div>
				</div>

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
						<ActionButton
							className="mr-1 lg:mr-4 text-text-primary! hover:bg-primary-blue-alpha-10! rounded-sm"
							variant={"destructiveText"}
							onClick={() => {
								form.reset();
							}}
						>
							<RefreshIcon /> {t("button.clear")}
						</ActionButton>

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

						<ActionButton
							className="mr-1 lg:mr-4 text-text-primary! hover:bg-primary-blue-alpha-10! rounded-sm"
							variant={"destructiveText"}
							onClick={() => {
								form.reset();
							}}
						>
							<RefreshIcon /> {t("button.clear")}
						</ActionButton>
					</div>
				</div>
			</form>
		</>
	);
};

CreateJobPartTimeForm.displayName = "CreateJobPartTimeForm";

export { CreateJobPartTimeForm };
