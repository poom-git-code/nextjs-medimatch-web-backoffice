"use client";

import { FileText, ShieldCheck, Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "@libs/utils/css";
import { ApplicantDetail } from "../types";
import { FitScoreCircle } from "@features/job-applicants/components/FitScoreCircle";
import { useExportCV } from "../hooks/useExportCV";

interface ApplicantDetailHeaderProps {
	applicant: ApplicantDetail;
}

const StatusBadge = ({ status }: { status: ApplicantDetail["status"] }) => {
	const { t } = useTranslation("applicant_detail");
	const isPending = status === "pending";
	return (
		<span
			className={cn(
				"inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full shadow-sm bg-white",
				isPending ? " text-[#F57C0A]" : "text-[#0BB767]",
			)}
		>
			<span className="w-1.5 h-1.5 rounded-full bg-current" />
			{isPending ? t("header.status.pending") : t("header.status.hired")}
		</span>
	);
};

export const ApplicantDetailHeader = ({ applicant }: ApplicantDetailHeaderProps) => {
	const { t } = useTranslation("applicant_detail");
	const isHired = applicant.status === "hired";
	const { exportCV, isExporting } = useExportCV();

	return (
		<div className="relative rounded-[20px] bg-white overflow-hidden shadow-sm border border-gray-100 flex flex-col h-[200px]">
			{/* 1. กล่องด้านบน (สีฟ้า) - ใช้ flex-1 เพื่อให้สูงครึ่งหนึ่ง */}
			<div
				className={cn(
					"flex-1 px-6 flex justify-between items-center", // ใช้ items-center เพื่อจัดเนื้อหาให้อยู่กลางแนวตั้ง
					isHired
						? "bg-gradient-to-r from-[#0395D8] to-[#0481a8]/80"
						: "bg-gradient-to-r from-[#0395D8] to-[#0481a8]/80",
				)}
			>
				{/* เว้นที่ด้านซ้าย (pl-[140px]) สำหรับรูปโปรไฟล์ */}
				<div className="pl-[140px] flex flex-col gap-0.5">
					<div className="flex items-center gap-3">
						<h1 className="text-[24px] font-bold text-white leading-tight">{applicant.name}</h1>
						<StatusBadge status={applicant.status} />
					</div>
					<p className="text-white/90 text-sm font-medium">{applicant.role}</p>
				</div>

				<button
					onClick={() => exportCV(applicant.name)}
					disabled={isExporting || !applicant.canExport}
					className="flex items-center gap-2 bg-white text-gray-700 text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
				>
					<FileText className="w-4 h-4 text-gray-400" />
					{isExporting ? t("header.exporting_cv") : t("header.export_cv")}
				</button>
			</div>

			{/* 2. กล่องด้านล่าง (สีเทาอ่อน) - ใช้ flex-1 เพื่อให้สูงเท่ากับกล่องบน */}
			<div className="flex-1 bg-[#F6F9FC] px-6 pl-[160px] flex items-center gap-12">
				{/* Fit Score */}
				<div className="flex items-center gap-3">
					<FitScoreCircle score={applicant.fitScore} />
					<div className="flex flex-col">
						<span className="text-[16px] font-semibold text-gray-700">{t("header.matching_criteria")}</span>
						<p className="text-[#96A4B1] text-[12px]">Specialities, Distant, Experiences</p>
						{/* <span className="text-sm text-gray-400">{applicant.matchingCriteria.join(", ")}</span> */}
					</div>
				</div>

				{/* Rating */}
				<div className="flex items-center gap-3">
					<Star className="w-6 h-6 text-[#FFA726] fill-[#FFA726]" />
					<div className="flex flex-col">
						<span className="text-sm font-semibold text-gray-700">
							{t("header.ratings", { value: applicant.rating.toFixed(1) })}
						</span>
						<span className="text-[#96A4B1] text-[12px]">{t("header.reviews", { count: applicant.reviewCount })}</span>
					</div>
				</div>
			</div>

			{/* 3. ส่วนรูปโปรไฟล์และ Level Badge - จัดให้อยู่กึ่งกลางแนวตั้ง (Vertical Center) ของทั้ง Container */}
			<div className="absolute left-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
				{/* Profile Photo */}
				<div className="w-[100px] h-[100px] rounded-full bg-white flex items-center justify-center border-[4px] border-white shrink-0 overflow-hidden shadow-md">
					{applicant.profileImage ? (
						<img
							src={applicant.profileImage}
							alt={applicant.name}
							className="w-full h-full object-cover"
						/>
					) : (
						<span className="text-3xl font-bold text-gray-400">
							{applicant.name
								.split(" ")
								.map((n) => n[0])
								.join("")
								.slice(0, 2)}
						</span>
					)}
				</div>

				{/* Level Badge */}
				<div className="flex items-center gap-1.5 bg-white border border-[#10B981] rounded-full px-4 py-0.5 shadow-sm">
					<ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
					<span className="text-[11px] font-bold text-[#10B981]">{t("header.level", { level: applicant.level })}</span>
				</div>
			</div>
		</div>
	);
};
