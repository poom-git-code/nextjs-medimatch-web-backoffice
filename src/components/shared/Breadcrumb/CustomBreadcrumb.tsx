import React from "react";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@components/ui/Breadcrumb";
import { IconHome } from "@assets/icons/Home";

interface BreadcrumbStep {
	label: string;
	href?: string;
}

interface CustomBreadcrumbProps {
	items: BreadcrumbStep[];
}

export const CustomBreadcrumb = ({ items }: CustomBreadcrumbProps) => {
	return (
		<Breadcrumb className="ml-6 mt-3.5">
			<BreadcrumbList className="flex items-center gap-2">
				<BreadcrumbItem>
					<BreadcrumbLink href="/" className="flex items-center gap-2">
						<IconHome className="h-5 w-5 text-text-gray-body" />
						<span className="text-[12px] text-text-gray-body font-normal">Home</span>
					</BreadcrumbLink>
				</BreadcrumbItem>

				{items.map((item, index) => (
					<React.Fragment key={index}>
						<BreadcrumbSeparator className="text-lg font-light text-text-gray-body">
							/
						</BreadcrumbSeparator>
						<BreadcrumbItem>
							{/* เช็คว่าเป็นรายการสุดท้าย หรือ ไม่มี href (สำหรับ Section หลักที่มี items) */}
							{index === items.length - 1 || !item.href ? (
								<BreadcrumbPage className="text-[12px] text-text-gray-body font-medium">{item.label}</BreadcrumbPage>
							) : (
								<BreadcrumbLink href={item.href} className="text-[12px] text-text-gray-body font-medium">
									{item.label}
								</BreadcrumbLink>
							)}
						</BreadcrumbItem>
					</React.Fragment>
				))}
			</BreadcrumbList>
		</Breadcrumb>
	);
};
