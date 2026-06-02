import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@components/ui/Dialog";
import { useJobListStore } from "@features/job-list/hooks/useJobListStore";
import { useTranslation } from "react-i18next";
import SelectJobType from "./components/SelectJobType";
import ChoosePackageUse from "./components/ChoosePackageUse";
import { useRequireRoles } from "@hooks/useRequireRoles";
import { Roles } from "@shared/types/roles";
import { ActionButton } from "@components/shared/ActionButtons";
import { useRouter } from "next/router";
import { resolveApplicationPath } from "@shared/types/applicationPath";
import { InlineError } from "@components/ui/InlineError";
import React from "react";

const ModelViewAllFacilityPackage = () => {
	const { t } = useTranslation("job_list");
	const { openModel, setOpenModel, packageId, setPackageId, jobTypeName, setJobTypeName } =
		useJobListStore();
	const { isAllowed: isPartnerAdmin } = useRequireRoles([Roles.PARTNER_ADMIN], false);
	const router = useRouter();

	const [showErrors, setShowErrors] = React.useState(false);

	const jobTypeError = isPartnerAdmin && !jobTypeName;

	const onOpenChangeClose = () => {
		setOpenModel(false);
		setPackageId(undefined);
		setJobTypeName("PARTTIME");
		setShowErrors(false);
	};

	const nextPage = () => {
		setShowErrors(true);
		if (jobTypeError) return;

		const basePath = resolveApplicationPath("/jobs/job-list/create-job");
		const url = packageId ? `${basePath}?facilityPackageId=${packageId}` : basePath;
		onOpenChangeClose();
		router.push(url);
	};

	return (
		<Dialog open={openModel} onOpenChange={onOpenChangeClose}>
			<DialogContent
				className="max-w-[90vw] sm:max-w-2xl lg:max-w-4xl p-0 overflow-hidden rounded-3xl"
				showCloseButton={false}
			>
				<DialogHeader className="pt-4 sm:pt-6 pb-0 flex flex-col items-center">
					<DialogTitle className="text-text-black-primary text-[20px] font-bold mb-2 sm:text-2xl">
						{t("model.create_job")}
					</DialogTitle>

					<div className="w-16 h-1 bg-sky-blue rounded-full mb-6" />
				</DialogHeader>

				<div className="flex-1 overflow-y-auto px-6 sm:px-15 pb-8">
					{isPartnerAdmin && (
						<>
							<SelectJobType />
							{showErrors && jobTypeError && (
								<InlineError errorMessage={t("model.validation.select_job_type")} />
							)}
						</>
					)}

					<div className="mt-7 max-h-[90vw]">
						<ChoosePackageUse />
					</div>
				</div>

				<DialogFooter className="mx-8 p-0 pb-6 mt-0 px-0! border-0">
					<div className="flex flex-row justify-between w-full gap-8">
						<ActionButton
							className="w-full max-w-21.25!"
							label={t("model.cancel")}
							variant={"primaryOutline"}
							onClick={onOpenChangeClose}
						/>
						<ActionButton
							className="w-full  max-w-21.25!"
							label={t("model.next")}
							variant={"primaryBlueMain"}
							onClick={nextPage}
						/>
					</div>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

ModelViewAllFacilityPackage.displayName = "ModelViewAllFacilityPackage";

export default ModelViewAllFacilityPackage;
