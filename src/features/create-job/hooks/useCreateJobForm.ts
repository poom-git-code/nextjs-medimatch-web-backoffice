import { useForm } from "@hooks/useForm";
import { useRequireRoles } from "@hooks/useRequireRoles";
import { Roles } from "@shared/types/roles";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { z } from "zod";

export type CreateFormValues = {
	department: string;
	departmentName: string;
	title: string;
	description: string;
	requiredPositions: string;
	shiftType: string;
	workDate: string;
	startTime: string;
	endTime: string;
	minWage: string;
	maxWage: string;
	currency: string;
	wageType: string;
	hideCompensation: boolean;
	roleId: string;
	roleName: string;
	specialties: { id: number; name: string }[];
	subSpecialties: { id: number; name: string; certificationId: number }[];
	candidateLevels: string[];
	publishGroup: string;
	publishGroupName: string;
	loopName: string;
	switchToNextAudience: boolean;
	waitTimeNextAudience: string;
	publishGroupIntervalMin: number;
	facilityPackageId: number | null;
	scheduleStartDate: string;
	scheduleStartTime: string;
	unitType: string;
	unit: string;
	unitName: string;
	subUnit: string[];
	subUnitObjects: { id: string; name: string }[];
	postingSchedule: string;
	yearsExperience: string;
	minExperienceYear: number;
	maxExperienceYear: number;
};

const initFormValues: CreateFormValues = {
	department: "",
	departmentName: "",
	title: "",
	description: "",
	requiredPositions: "",
	shiftType: "",
	workDate: "",
	startTime: "",
	endTime: "",
	minWage: "",
	maxWage: "",
	currency: "",
	wageType: "",
	hideCompensation: false,
	roleId: "",
	roleName: "",
	specialties: [],
	subSpecialties: [],
	candidateLevels: [],
	publishGroup: "hospital",
	publishGroupName: "",
	loopName: "",
	switchToNextAudience: false,
	publishGroupIntervalMin: 0,
	facilityPackageId: null,
	scheduleStartDate: new Date().toISOString(),
	scheduleStartTime: new Date().toTimeString().slice(0, 5),
	unitType: "",
	unit: "",
	unitName: "",
	subUnit: [],
	subUnitObjects: [],
	waitTimeNextAudience: "",
	postingSchedule: "instant_posting",
	yearsExperience: "",
	minExperienceYear: 0,
	maxExperienceYear: 0,
};

export const useCreateJobForm = (
	action: (data: CreateFormValues) => void,
	initValues: Partial<CreateFormValues> = initFormValues,
) => {
	const [t, i18n] = useTranslation("create_job");
	const { isAllowed: humanResource } = useRequireRoles([Roles.PARTNER_ADMIN], false);

	const schema = useMemo(() => {
		return z
			.object({
				// department: z.string().min(1, t("error.department")),
				title: z.string().trim().min(1, t("error.title")),
				description: z.string().trim().min(1, t("error.description")),
				requiredPositions: z.string().min(1, t("error.requiredPositions")),
				workDate: z.string().trim().min(1, t("error.workDate")),
				startTime: z.string().trim().min(1, t("error.startTime")),
				endTime: z.string().trim().min(1, t("error.endTime")),
				shiftType: z.string().min(1, t("error.shiftType")),
				minWage: z.string().min(1, t("error.minWage")),
				maxWage: z.string().min(1, t("error.maxWage")),
				currency: z.string().trim().min(1, t("error.currency")),
				wageType: z.string().trim().min(1, t("error.wageType")),
				roleId: z.string().min(1, t("error.roleId")),
				yearsExperience: z.string().trim().min(1, t("error.yearsExperience")),
				specialties: z.array(z.object({ id: z.number(), name: z.string() })).min(1, t("error.specialtyIds")),
				candidateLevels: z.array(z.string()).min(1, t("error.candidateLevels")),

				// Field อื่นๆ ที่ใช้ควบคุมเงื่อนไข
				switchToNextAudience: z.boolean(),
				postingSchedule: z.string(),

				// Field ที่ติดเงื่อนไข ให้รับเป็น optional string ไว้ก่อนเพื่อรอการกลั่นกรอง
				department: z.string().trim().optional(),
				waitTimeNextAudience: z.string().trim().optional(),
				scheduleStartDate: z.string().trim().optional(),
				scheduleStartTime: z.string().trim().optional(),

				unitType: z.string().trim().min(1, t("error.unitType")),
			})
			.superRefine((data, ctx) => {
				if (humanResource && !data.department) {
					ctx.addIssue({
						code: "custom",
						message: t("error.department"),
						path: ["department"],
					});
				}

				if (Number(data.maxWage) < Number(data.minWage)) {
					ctx.addIssue({
						code: "custom",
						message: t("error.maxSalaryMustBe"),
						path: ["maxWage"],
					});
				}

				if (
					data.switchToNextAudience &&
					(!data.waitTimeNextAudience || data.waitTimeNextAudience.length === 0)
				) {
					ctx.addIssue({
						code: "custom",
						message: t("error.waitTimeNextAudience"),
						path: ["waitTimeNextAudience"],
					});
				}

				if (data.postingSchedule === "schedule_posting") {
					if (!data.scheduleStartDate) {
						ctx.addIssue({
							code: "custom",
							message: t("error.scheduleStartDate"),
							path: ["scheduleStartDate"],
						});
					}
					if (!data.scheduleStartTime) {
						ctx.addIssue({
							code: "custom",
							message: t("error.scheduleStartTime"),
							path: ["scheduleStartTime"],
						});
					}
				}

		});
	}, [i18n.language, t, humanResource]);

	const form = useForm<CreateFormValues>({
		action: action,
		schema: schema as never,
		initFormValues: { ...initFormValues, ...initValues },
	});

	return form;
};
