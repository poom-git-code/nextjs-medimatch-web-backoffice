import React from "react";
import { cn } from "@libs/utils/css";
import { useTranslation } from "react-i18next";

interface StepperProps {
	currentStep: number;
}

export const FormStepper = ({ currentStep }: StepperProps) => {
	const { t } = useTranslation("create_job");

	const steps = [
		{ id: 1, label: t('dialog.formStepper.review') },
		{ id: 2, label: t('dialog.formStepper.credit') },
	];

	return (
		<div className="flex items-center justify-center w-full pb-8">
			<div className="flex items-center gap-4">
				{steps.map((step, index) => (
					<React.Fragment key={step.id}>
						{/* ส่วนของวงกลมตัวเลขและ Label */}
						<div className="flex items-center gap-3">
							<div
								className={cn(
									"flex items-center justify-center w-6 h-6 rounded-full text-sm font-semibold transition-colors",
									currentStep >= step.id
										? "bg-primary-active-500 text-white"
										: "bg-black/60 text-white",
								)}
							>
								{step.id}
							</div>
							<span
								className={cn(
									"text-[14px] font-normal whitespace-nowrap",
									currentStep >= step.id ? "text-black/85 font-semibold" : "text-black/60",
								)}
							>
								{step.label}
							</span>
						</div>

						{/* เส้นเชื่อมระหว่าง Step (ยกเว้นอันสุดท้าย) */}
						{index < steps.length - 1 && <div className="w-16 sm:w-24 h-px bg-[#E2E8F0] mx-2" />}
					</React.Fragment>
				))}
			</div>
		</div>
	);
};
