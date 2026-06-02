"use client";

import * as React from "react";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@components/ui/Dialog";
import { ActionButton } from "./ActionButtons";

interface ActionDialogProps {
	isOpen: boolean;
	onClose: () => void;
	title: string;
	description: string | React.ReactNode;
	confirmLabel?: string;
	cancelLabel?: string;
	onConfirm?: () => void;
	isLoading?: boolean;
}

export const ActionDialog = ({
	isOpen,
	onClose,
	title,
	description,
	confirmLabel = "Request Now",
	cancelLabel = "Cancel",
	onConfirm,
	isLoading = false,
}: ActionDialogProps) => {
	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent className="max-w-105 p-0 overflow-hidden rounded-3xl" showCloseButton={false}>
				<DialogHeader className="pt-10 pb-6 px-10 flex flex-col items-center">
					{/* หัวข้อ */}
					<DialogTitle className="text-text-black-primary text-2xl font-bold mb-2">
						{title}
					</DialogTitle>

					{/* เส้นคั่นสีฟ้าสั้นๆ ใต้หัวข้อ */}
					<div className="w-16 h-1 bg-sky-blue rounded-full mb-6" />

					{/* รายละเอียด - รองรับการส่ง JSX เข้ามาเพื่อให้ทำตัวหนาเฉพาะจุดได้ */}
					<DialogDescription className="text-center text-text-black-primary leading-relaxed font-medium">
						{description}
					</DialogDescription>
				</DialogHeader>

				<DialogFooter className="flex flex-row gap-4 px-10 pb-10 pt-0 border-none justify-center">
					<ActionButton
						onClick={onClose}
						label={cancelLabel}
						variant="primaryOutline"
						className="flex-1 h-12 rounded-lg border-text-primary text-text-primary"
					/>
					<ActionButton
						onClick={onConfirm}
						label={confirmLabel}
						isLoading={isLoading}
						className="flex-1 h-12 rounded-lg bg-text-primary hover:bg-primary-hover"
					/>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};
