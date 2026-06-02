import { useEffect, useMemo } from "react";
import { useForm as useFormTanStack } from "@tanstack/react-form";
import { z } from "zod";
import { useTranslation } from "react-i18next";

export type UseFormProps<T> = {
	action: (data: T) => void;
	schema: z.core.$ZodAny;
	initFormValues?: T;
};

export const useForm = <T>({ action, schema, initFormValues }: UseFormProps<T>) => {
	const { i18n } = useTranslation();

	const initialValues = useMemo(() => {
		return initFormValues;
	}, [initFormValues]);

	const form = useFormTanStack({
		defaultValues: initialValues,
		validators: {
			onSubmit: schema,
		},
	});

	// Update form validators when schema changes
	useEffect(() => {
		form.update({
			defaultValues: initialValues,
			validators: {
				onSubmit: schema,
			},
			onSubmit: async ({ value }) => {
				action(value);
			},
		});
	}, [schema, form, action, initialValues]);

	// Validate form when language changes
	useEffect(() => {
		if (!form.state.isValid) form.validate("submit");
	}, [i18n.language, form]);

	return form;
};
