import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import {
	translationEN as creditManagementTranslationEN,
	translationTH as creditManagementTranslationTH,
} from "@features/credit-management";

import {
	translationEN as jobListTranslationEN,
	translationTH as jobListTranslationTH,
} from "@features/job-list";

import {
	translationEN as createJobTranslationEN,
	translationTH as createJobTranslationTH,
} from "@features/create-job";

import {
	translationEN as pendingRequestsTranslationEN,
	translationTH as pendingRequestsTranslationTH,
} from "@features/pending-requests";

import {
	translationEN as requestDetailTranslationEN,
	translationTH as requestDetailTranslationTH,
} from "@features/request-detail";

import {
	translationEN as jobDetailTranslationEN,
	translationTH as jobDetailTranslationTH,
} from "@features/job-detail";

import {
	translationEN as editJobTranslationEN,
	translationTH as editJobTranslationTH,
} from "@features/edit-job";

import {
	translationEN as activityLogTranslationEN,
	translationTH as activityLogTranslationTH,
} from "@features/activity-log";

import {
	translationEN as jobApplicantsTranslationEN,
	translationTH as jobApplicantsTranslationTH,
} from "@features/job-applicants";

import {
	translationEN as applicantDetailTranslationEN,
	translationTH as applicantDetailTranslationTH,
} from "@features/applicant-detail";

export const locales = ["en-EN", "th-TH"] as const;
export const defaultLocale = locales[0];
export type Locale = (typeof locales)[number];

export const namespaces = ["credit_management"] as const;
export type Namespace = (typeof namespaces)[number];

const resources = {
	[locales[0]]: {
		credit_management: creditManagementTranslationEN,
		job_list: jobListTranslationEN,
		create_job: createJobTranslationEN,
		pending_requests: pendingRequestsTranslationEN,
		request_detail: requestDetailTranslationEN,
		job_detail: jobDetailTranslationEN,
		edit_job: editJobTranslationEN,
		activity_log: activityLogTranslationEN,
		job_applicants: jobApplicantsTranslationEN,
		applicant_detail: applicantDetailTranslationEN,
	} as Record<Namespace, any>,
	[locales[1]]: {
		credit_management: creditManagementTranslationTH,
		job_list: jobListTranslationTH,
		create_job: createJobTranslationTH,
		pending_requests: pendingRequestsTranslationTH,
		request_detail: requestDetailTranslationTH,
		job_detail: jobDetailTranslationTH,
		edit_job: editJobTranslationTH,
		activity_log: activityLogTranslationTH,
		job_applicants: jobApplicantsTranslationTH,
		applicant_detail: applicantDetailTranslationTH,
	} as Record<Namespace, any>,
};

i18n
	.use(LanguageDetector)
	.use(initReactI18next)
	.init({
		resources,
		fallbackLng: defaultLocale,
		detection: {
			order: ["localStorage", "navigator", "cookie"],
			caches: ["localStorage"],
		},
		interpolation: {
			escapeValue: false,
		},
		ns: namespaces,
	});

export default i18n;
