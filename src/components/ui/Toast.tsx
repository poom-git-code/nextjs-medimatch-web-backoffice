"use client";

import { cn } from "@libs/utils/css";
import { Check, Info, AlertTriangle, X } from "lucide-react";
import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
	return (
		<Sonner
			className="toaster group"
			toastOptions={{
				classNames: {
					toast:
						"group toast !items-start !py-2 !text-lg !font-medium text-gray-900 border border-gray-200 shadow-lg rounded-lg p-4 flex items-center gap-3 !min-w-[343px]",
					// ปรับแต่งส่วนเนื้อหา (Title และ Description)
					title: "!text-lg !font-medium !text-[#2D3748] !m-0 !leading-6",
					description: "!text-sm !font-normal !text-[#4A5568] !block !leading-relaxed !mt-1",

					// ปรับแต่งสีตามสถานะ 
					success: "!bg-success-green-normal-active-500 !border-success-green-primary !text-success-green-800",
					error: "!bg-error-red-50 !border-error-red-200 !text-error-red-800",
					warning: "!bg-warning-yellow-50 !border-warning-yellow-200 !text-warning-yellow-800",
					info: "!bg-cherry-red-50 !border-cherry-red-200 !text-cherry-red-800",

					// ปรับแต่งปุ่มปิด (Close Button)
					closeButton: cn("top-[15px]! left-[330px]! border-0! text-black! h-[20px]! w-[20px]! bg-transparent! hover:bg-transparent!"),
				},
			}}
			icons={{
				success: (
					<div className="shrink-0 w-5 h-5 border-success-green-main border-2 rounded-full flex items-center justify-center mt-2.5">
						<Check className="w-3 h-3 text-success-green-main" strokeWidth={5} />
					</div>
				),
				error: (
					<div className="shrink-0 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center mt-0.5">
						<X className="w-3 h-3 text-white" />
					</div>
				),
				warning: (
					<div className="shrink-0 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center mt-0.5">
						<AlertTriangle className="w-3 h-3 text-white" />
					</div>
				),
				info: (
					<div className="shrink-0 w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center mt-0.5">
						<Info className="w-3 h-3 text-white" />
					</div>
				),
			}}
			closeButton
			richColors
			{...props}
		/>
	);
};

export { Toaster };
