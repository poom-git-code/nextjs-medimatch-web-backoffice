"use client";

import React, { useRef, useCallback, useEffect, useState } from "react";
import {
	Briefcase,
	Stethoscope,
	GraduationCap,
	User,
	Building2,
	CheckCircle2,
	XCircle,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Chip } from "@components/ui/Chip";
import { ApplicantDetail, Experience, Specialty, Education } from "../types";

type SectionId = "experiences" | "specialities" | "educations";

const ExperienceItem = ({ exp }: { exp: Experience }) => (
	<div className="pb-2 mb-2">
		<div className="flex items-center gap-2 mb-1 flex-wrap">
			<span className="text-sm font-semibold text-info-blue-primary">{exp.hospitalName}</span>
			<span className="text-text-neutral-gray text-xs">•</span>
			<span className="text-xs text-text-neutral-gray">
				{exp.duration && <span className="text-text-gray-body">({exp.duration})</span>}
			</span>
		</div>
		<div className="flex items-center gap-1.5 text-sm text-text-gray-body mb-1">
			<User className="w-3.5 h-3.5 text-text-neutral-gray shrink-0" />
			<span>{exp.role || "-"}</span>
		</div>
		<div className="flex items-center gap-1.5 text-sm text-text-gray-body">
			<Building2 className="w-3.5 h-3.5 text-text-neutral-gray shrink-0" />
			<span>{exp.department || "-"}</span>
		</div>
	</div>
);

const SpecialtyItem = ({ specialty }: { specialty: Specialty }) => {
	const { t } = useTranslation("applicant_detail");
	return (
		<div className="flex items-center gap-3 mb-3 last:mb-0">
			<span className="bg-[#06B5ED] text-white text-xs px-4 py-1.5 rounded-full">
				{specialty.name}
			</span>
			{specialty.verified ? (
				<div className="flex items-center gap-1.5 text-[#066539]">
					<CheckCircle2 size={16} strokeWidth={2} />
					<span className="text-xs font-medium">{t("tabs.verified") || "Verified"}</span>
				</div>
			) : (
				<div className="flex items-center gap-1.5 text-[#874406]">
					<XCircle size={16} strokeWidth={2} />
					<span className="text-xs font-medium">{t("tabs.unverified") || "Unverified"}</span>
				</div>
			)}
		</div>
	);
};

const EducationItem = ({ edu }: { edu: Education }) => (
	<div className="pb-4 mb-4 border-b border-[#96A4B1] last:border-none last:mb-0 last:pb-0">
		<span className="text-sm font-semibold text-info-blue-primary block mb-1">
			{edu.courseName || "-"}
		</span>
		<div className="flex items-center gap-1.5 text-xs text-text-neutral-gray mb-1">
			<span>
				{edu.startDate || "-"} - {edu.endDate || "-"}
			</span>
		</div>
		<div className="flex items-center gap-1.5 text-sm text-text-gray-body">
			<Building2 className="w-3.5 h-3.5 text-text-neutral-gray shrink-0" />
			<span>{edu.institution || "-"}</span>
		</div>
	</div>
);

const sections = [
	{ id: "experiences" as SectionId, icon: <Briefcase className="w-4 h-4" /> },
	{ id: "specialities" as SectionId, icon: <Stethoscope className="w-4 h-4" /> },
	{ id: "educations" as SectionId, icon: <GraduationCap className="w-4 h-4" /> },
];

interface ApplicantDetailTabsProps {
	applicant: ApplicantDetail;
}

export const ApplicantDetailTabs = ({ applicant }: ApplicantDetailTabsProps) => {
	const { t } = useTranslation("applicant_detail");
	const [activeSection, setActiveSection] = useState<SectionId>("experiences");
	const sectionRefs = useRef<Record<SectionId, HTMLDivElement | null>>({
		experiences: null,
		specialities: null,
		educations: null,
	});
	const navRef = useRef<HTMLElement>(null);
	const isScrollingRef = useRef(false);

	const scrollToSection = useCallback((sectionId: SectionId) => {
		const el = sectionRefs.current[sectionId];
		if (!el) return;
		isScrollingRef.current = true;
		setActiveSection(sectionId);
		el.scrollIntoView({ behavior: "smooth", block: "start" });
		setTimeout(() => {
			isScrollingRef.current = false;
		}, 600);
	}, []);

	useEffect(() => {
		const handleScroll = () => {
			if (isScrollingRef.current) return;
			let closest: SectionId = "experiences";
			let closestDist = Infinity;
			for (const section of sections) {
				const el = sectionRefs.current[section.id];
				if (!el) continue;
				const dist = Math.abs(el.getBoundingClientRect().top);
				if (dist < closestDist) {
					closestDist = dist;
					closest = section.id;
				}
			}
			setActiveSection(closest);
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<div>
			<nav ref={navRef} className="flex border-b border-gray-200 sticky top-0 bg-white z-10">
				{sections.map((section) => (
					<button
						key={section.id}
						type="button"
						onClick={() => scrollToSection(section.id)}
						className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
							activeSection === section.id
								? "border-info-blue-primary text-info-blue-primary"
								: "border-transparent text-text-neutral-gray hover:text-text-gray-body"
						}`}
					>
						{section.icon}
						{t(`tabs.${section.id}`)}
					</button>
				))}
			</nav>

			<div className="pt-5">
				<div className="pb-8 mb-5 border-b border-gray-200 last:border-none last:mb-0 last:pb-0">
					<div
						ref={(el) => {
							sectionRefs.current.experiences = el;
						}}
						className="flex items-center gap-2 mb-4"
					>
						<Briefcase className="w-5 h-5 text-text-primary" />
						<h3 className="text-base font-semibold text-text-gray-body">{t("tabs.experiences")}</h3>
					</div>
					{applicant.experiences.map((exp, i) => (
						<ExperienceItem key={i} exp={exp} />
					))}
				</div>

				<div
					ref={(el) => {
						sectionRefs.current.specialities = el;
					}}
					className="pb-8 mb-5 border-b border-gray-200 last:border-none last:mb-0 last:pb-0"
				>
					<div className="flex items-center gap-2 mb-4">
						<Stethoscope className="w-5 h-5 text-text-primary" />
						<h3 className="text-base font-semibold text-text-gray-body">
							{t("tabs.specialities")}
						</h3>
					</div>
					
					{applicant.specialties.map((s, i) => (
						<SpecialtyItem key={i} specialty={s} />
					))}
				</div>

				<div
					ref={(el) => {
						sectionRefs.current.educations = el;
					}}
					className="pb-8 mb-5 border-b border-gray-200 last:border-none last:mb-0 last:pb-0"
				>
					<div className="flex items-center gap-2 mb-4">
						<GraduationCap className="w-5 h-5 text-text-primary" />
						<h3 className="text-base font-semibold text-text-gray-body">{t("tabs.educations")}</h3>
					</div>
					{applicant.educations.map((edu, i) => (
						<EducationItem key={i} edu={edu} />
					))}
				</div>
			</div>
		</div>
	);
};
