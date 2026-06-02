import { useQuery } from "@tanstack/react-query";
import { useServices } from "@hooks/useServices";
import { useUserContextStore } from "@stores/userContext";
import { useSearchParams } from "next/navigation";
import { ApplicationResponse } from "@services/jobService";
import { ApplicantDetail } from "../types";

export const APPLICANT_DETAIL_QUERY_KEY = ["applicant-detail"];

const STATUS_ID_MAP: Record<number, ApplicantDetail["status"]> = {
	1: "pending",
	4: "hired",
};

function mapResponseToApplicantDetail(data: ApplicationResponse): ApplicantDetail {
	const { applicant, match, statusId, permissions } = data;

	return {
		id: data.applyId,
		name: applicant.fullName,
		status: STATUS_ID_MAP[statusId] ?? "pending",
		role: applicant.roleName,
		profileImage: applicant.avatarUrl || undefined,
		level: applicant.userLevel,
		fitScore: match.fitScore,
		matchingCriteria: applicant.specialities
			.filter((s) => match.specialitiesMatched.includes(s.id))
			.map((s) => s.name),
		rating: 0,
		reviewCount: 0,
		gender: applicant.gender,
		age: applicant.age,
		nickname: applicant.nickName,
		professionalLicenses: applicant.professionalLicenses.map((pl) => ({
			name: pl.name,
			verified: pl.isVerified,
		})),
		contactInfo: applicant.contact
			? {
					address: applicant.contact.address,
					email: applicant.contact.email,
					lineId: applicant.contact.lineId,
					phone: applicant.contact.phone,
				}
			: null,
		experiences: applicant.experiences.map((exp) => {
			const parts: string[] = [];
			if (exp.years > 0) {
				parts.push(`${exp.years} ${exp.years === 1 ? "year" : "years"}`);
			}
			if (exp.months > 0) {
				parts.push(`${exp.months} ${exp.months === 1 ? "month" : "months"}`);
			}
			return {
				hospitalName: exp.facilityName,
				duration: parts.join(", "),
				role: applicant.roleName,
				department: exp.departmentName ?? "",
			};
		}),
		specialties: applicant.specialities.map((s) => ({
			name: s.name,
			verified: s.isVerified,
		})),
		educations: (applicant.educations as any[]).map((edu) => ({
			courseName: edu.courseName ?? edu.course_name ?? "",
			startDate: edu.startDate ?? edu.start_date ?? "",
			endDate: edu.endDate ?? edu.end_date ?? "",
			institution: edu.institution ?? edu.facilityName ?? "",
		})),
		canHire: permissions?.canHire ?? false,
		canExport: permissions?.canExport ?? false,
	};
}

export const useApplicantDetailQuery = () => {
	const { jobService } = useServices();
	const { facilityId } = useUserContextStore();
	const searchParams = useSearchParams();
	const jobId = Number(searchParams.get("jobId") ?? 0);
	const applyId = Number(searchParams.get("applyId") ?? 0);

	const query = useQuery({
		queryKey: [...APPLICANT_DETAIL_QUERY_KEY, facilityId, jobId, applyId],
		queryFn: () => jobService.getJobApplicantDetail(facilityId ?? 0, jobId, applyId),
		enabled: Boolean(facilityId && facilityId > 0 && jobId > 0 && applyId > 0),
		refetchInterval: 0,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
	});

	return {
		applicant: query.data ? mapResponseToApplicantDetail(query.data) : null,
		isLoading: query.isLoading,
		isFetching: query.isFetching,
		error: query.error,
		refetch: query.refetch,
	};
};
