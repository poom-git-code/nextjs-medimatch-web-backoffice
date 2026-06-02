"use client";

import {
	MapPin,
	Mail,
	MessageSquare,
	Phone,
	User,
	Cake,
	Tag,
	VenusAndMars,
	CircleCheck,
	CircleX,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Chip } from "@components/ui/Chip";
import { ApplicantDetail } from "../types";

interface SectionCardProps {
	title: string;
	children: React.ReactNode;
}

const SectionCard = ({ title, children }: SectionCardProps) => (
	<div className="rounded-lg border border-gray-100 p-4 bg-white shadow-sm">
		<h3 className="text-sm font-semibold text-text-gray-body mb-3">{title}</h3>
		{children}
	</div>
);

const InfoRow = ({
	icon,
	label,
	value,
}: {
	icon: React.ReactNode;
	label: string;
	value: string;
}) => (
	<div className="flex items-center gap-2 text-sm mb-2 last:mb-0">
		<span className="text-text-neutral-gray shrink-0">{icon}</span>
		<span className="text-text-neutral-gray font-normal">{label}</span>
		<span className="text-text-gray-body font-medium ml-auto">{value || "-"}</span>
	</div>
);

interface ApplicantDetailLeftPanelProps {
	applicant: ApplicantDetail;
}

export const ApplicantDetailLeftPanel = ({ applicant }: ApplicantDetailLeftPanelProps) => {
	const { t } = useTranslation("applicant_detail");
	const isHired = applicant.status === "hired";

	console.log("isHired:", isHired);
	return (
		<div className="flex flex-col gap-4">
			{/* Personal Info */}
			<SectionCard title={t("left_panel.personal_info.title")}>
				<InfoRow
					icon={<VenusAndMars className="w-4 h-4" />}
					label={t("left_panel.personal_info.gender")}
					value={applicant.gender}
				/>
				<InfoRow
					icon={<User className="w-4 h-4" />}
					label={t("left_panel.personal_info.age")}
					value={
						applicant.age != null
							? t("left_panel.personal_info.age_value", { age: applicant.age })
							: ""
					}
				/>
				<InfoRow
					icon={<Tag className="w-4 h-4" />}
					label={t("left_panel.personal_info.nickname")}
					value={applicant.nickname}
				/>
			</SectionCard>

			{/* Professional License */}
			<SectionCard title={t("left_panel.professional_license.title")}>
				{applicant.professionalLicenses.length > 0 ? (
					<div className="flex flex-col gap-3">
						{applicant.professionalLicenses.map((pl) => (
							<div key={pl.name} className="flex items-center justify-between gap-4">
								<p className="text-sm text-info-blue-primary leading-relaxed flex-1">
									{pl.name || "-"}
								</p>
								<div className="flex-none">
									{pl.verified ? (
										<div className="flex items-center gap-1.5 text-[#066539]">
											<CircleCheck size={16} strokeWidth={2} />
											<span className="text-xs font-medium">
												{t("left_panel.professional_license.verified") || "Verified"}
											</span>
										</div>
									) : (
										<div className="flex items-center gap-1.5 text-[#874406]">
											<CircleX size={16} strokeWidth={2} />
											<span className="text-xs font-medium">
												{t("left_panel.professional_license.unverified") || "Unverified"}
											</span>
										</div>
									)}
								</div>
							</div>
						))}
					</div>
				) : (
					<p className="text-sm text-text-neutral-gray">-</p>
				)}
			</SectionCard>

			{/* Contact Info */}
			<SectionCard title={t("left_panel.contact_info.title")}>
				{isHired ? (
					<div className="flex flex-col gap-3 text-sm">
						<div className="flex items-start gap-2">
							<MapPin className="w-4 h-4 text-text-neutral-gray shrink-0 mt-0.5" />
							<div className="flex w-full justify-between gap-2">
								<span className="text-text-neutral-gray shrink-0">
									{t("left_panel.contact_info.address")}
								</span>
								<span className="text-text-gray-body text-right">
									{applicant?.contactInfo?.address ? applicant.contactInfo.address : "-"}
								</span>
							</div>
						</div>
						<div className="flex items-center gap-2">
							<Mail className="w-4 h-4 text-text-neutral-gray shrink-0" />
							<div className="flex w-full justify-between gap-2">
								<span className="text-text-neutral-gray shrink-0">
									{t("left_panel.contact_info.email")}
								</span>
								<span className="text-text-gray-body text-right">
									{applicant?.contactInfo?.email ? applicant.contactInfo.email : "-"}
								</span>
							</div>
						</div>
						<div className="flex items-center gap-2">
							<MessageSquare className="w-4 h-4 text-text-neutral-gray shrink-0" />
							<div className="flex w-full justify-between gap-2">
								<span className="text-text-neutral-gray shrink-0">
									{t("left_panel.contact_info.line_id")}
								</span>
								<span className="text-text-gray-body text-right">
									{applicant?.contactInfo?.lineId ? applicant.contactInfo.lineId : "-"}
								</span>
							</div>
						</div>
						<div className="flex items-center gap-2">
							<Phone className="w-4 h-4 text-text-neutral-gray shrink-0" />
							<div className="flex w-full justify-between gap-2">
								<span className="text-text-neutral-gray shrink-0">
									{t("left_panel.contact_info.phone")}
								</span>
								<span className="text-text-gray-body text-right">
									{applicant?.contactInfo?.phone ? applicant.contactInfo.phone : "-"}
								</span>
							</div>
						</div>
					</div>
				) : (
					<div className="relative">
						<div className="filter blur-[5px] opacity-60 pointer-events-none select-none flex flex-col gap-3 text-sm py-1">
							<div className="flex items-start gap-2">
								<MapPin className="w-4 h-4 text-text-neutral-gray shrink-0 mt-0.5" />
								<div className="flex w-full justify-between gap-2">
									<span className="text-text-neutral-gray shrink-0">Address :</span>
									<span className="text-text-gray-body text-right">
										12/852 Soi 45
										<br />
										Bangmod,Bangkok
									</span>
								</div>
							</div>
							<div className="flex items-center gap-2">
								<Mail className="w-4 h-4 text-text-neutral-gray shrink-0" />
								<div className="flex w-full justify-between gap-2">
									<span className="text-text-neutral-gray shrink-0">Email :</span>
									<span className="text-text-gray-body text-right">Alena_@gmail.com</span>
								</div>
							</div>
							<div className="flex items-center gap-2">
								<MessageSquare className="w-4 h-4 text-text-neutral-gray shrink-0" />
								<div className="flex w-full justify-between gap-2">
									<span className="text-text-neutral-gray shrink-0">Line ID :</span>
									<span className="text-text-gray-body text-right">Nana.M</span>
								</div>
							</div>
							<div className="flex items-center gap-2">
								<Phone className="w-4 h-4 text-text-neutral-gray shrink-0" />
								<div className="flex w-full justify-between gap-2">
									<span className="text-text-neutral-gray shrink-0">Phone :</span>
									<span className="text-text-gray-body text-right">098-256-2563</span>
								</div>
							</div>
						</div>

						<div className="absolute inset-0 flex items-center justify-center px-2">
							<div className="bg-white/95 rounded-2xl px-5 py-3 shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
								<p className="text-sm text-center text-[#4B5563] font-medium leading-relaxed">
									{t("left_panel.contact_info.locked_message")}
								</p>
							</div>
						</div>
					</div>
				)}
			</SectionCard>
		</div>
	);
};
