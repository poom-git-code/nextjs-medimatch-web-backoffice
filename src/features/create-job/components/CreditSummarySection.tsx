import React from "react";
import { cn } from "@libs/utils/css";
import { useTranslation } from "react-i18next";
import { useCreateJobStore } from "@features/create-job/hooks/useCreateJobStore";

interface CreditSummaryProps {
	creditRequired?: number;
	remainingBalance?: number;
	className?: string;
}

export const CreditSummarySection = ({
	creditRequired = 0,
	remainingBalance = 10,
	className,
}: CreditSummaryProps) => {
	const { t } = useTranslation("create_job");
	const { packagePartTime, form } = useCreateJobStore();
	const isUnlimited = packagePartTime?.creditsTotal === -1;

	return (
		<div className={cn("w-full space-y-6 py-4", className)}>
			{/* หัวข้อหลัก */}
			<h2 className="text-center text-[#1A202C] text-[14px] sm:text-[16px] font-semibold">
				{t("dialog.creditDeduction.credits_will")}
			</h2>

			{/* การจัดวางกล่องเครดิตแบบ Grid: 1 คอลัมน์ในมือถือ, 2 คอลัมน์ในจอใหญ่ */}
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
				{/* กล่อง Credit Required (สีชมพูอ่อน) */}
				<div className="bg-[#FDECEC] rounded-2xl p-6 flex flex-col justify-center min-h-30 transition-all">
					<span className="text-text-gray-body text-[14px] font-normal mb-2">
						{t("dialog.creditDeduction.credit_required")}
					</span>
					<div className="flex flex-row items-center justify-center gap-2">
						<span className="text-[#2D3748] text-2xl sm:text-3xl font-bold">
							{form.publishGroup === "system" ? form.requiredPositions : 0}
						</span>
						<span className="text-[#4A5568] text-lg sm:text-xl font-semibold">
							{t("dialog.creditDeduction.credits")}
						</span>
					</div>
				</div>

				{/* กล่อง Remaining Balance (สีครีมส้มอ่อน) */}
				<div className="bg-[#FFF4E5] rounded-2xl p-6 flex flex-col justify-center min-h-30 transition-all">
					<span className="text-[#4A5568] text-[14px] font-normal mb-2">
						{t("dialog.creditDeduction.remaining_balance")}
					</span>
					<div className="flex flex-row items-center justify-center gap-2">
						<span className="text-[#2D3748] text-2xl sm:text-3xl font-bold">
							{isUnlimited ? t("unlimited") : (packagePartTime?.creditsRemaining ?? 0)}
						</span>
						<span className="text-[#4A5568] text-lg sm:text-xl font-semibold">
							{isUnlimited ? null : t("dialog.creditDeduction.credits")}
						</span>
					</div>
				</div>
			</div>
		</div>
	);
};
