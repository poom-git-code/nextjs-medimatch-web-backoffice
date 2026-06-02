import { useForm } from "@hooks/useForm";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { z } from "zod";

export type EditJobFormValues = {
	minWage: number;
	maxWage: number;
	currency: string;
	wageType: string;
	hideCompensation: boolean;
	candidateLevels: string[];
};

const initFormValues: EditJobFormValues = {
	minWage: 0,
	maxWage: 0,
	currency: "",
	wageType: "",
	hideCompensation: false,
	candidateLevels: [],
};

export const useEditJobForm = (
	action: (data: EditJobFormValues) => void,
	initValues: Partial<EditJobFormValues> = initFormValues,
) => {
	const [t, i18n] = useTranslation("edit_job");

	const schema = useMemo(() => {
		return z
			.object({
				minWage: z.number().min(1, t("error.minWage")),
				maxWage: z.number().min(1, t("error.maxWage")),
				currency: z.string().trim().min(1, t("error.currency")),
				wageType: z.string().trim().min(1, t("error.wageType")),
				hideCompensation: z.boolean(),
				candidateLevels: z.array(z.string()),
			})
			.superRefine((data, ctx) => {
				if (data.maxWage < data.minWage) {
					ctx.addIssue({
						code: "custom",
						message: t("error.maxSalaryMustBe"),
						path: ["maxWage"],
					});
				}
			});
	}, [i18n.language, t]);

	const form = useForm<EditJobFormValues>({
		action: action,
		schema: schema as never,
		initFormValues: {
			minWage: initValues.minWage ?? initFormValues.minWage,
			maxWage: initValues.maxWage ?? initFormValues.maxWage,
			currency: initValues.currency ?? initFormValues.currency,
			wageType: initValues.wageType ?? initFormValues.wageType,
			hideCompensation: initValues.hideCompensation ?? initFormValues.hideCompensation,
			candidateLevels: initValues.candidateLevels ?? initFormValues.candidateLevels,
		},
	});

	return form;
};

export type EditJobForm = ReturnType<typeof useEditJobForm>;
