import { useTranslation } from "react-i18next";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { useJobListStore } from "@features/job-list/hooks/useJobListStore";
import { ActionRadioItem } from "@components/shared/ActionRadioItem";
import { IconChartBreakoutCircle, IconClockEdit } from "@assets/icons/Clock";
import { useCreateJobMutation } from "@features/job-list/hooks/useCreateJobMutation";
import { PackageType } from "@shared/types/packageType";
import { FacilitPackagesAvailable } from "@features/job-list/types/FacilitPackagesAvailable";
import { useUserContextStore } from "@stores/userContext";
import useToast from "@hooks/useToast";

const SelectJobType = () => {
	const { t } = useTranslation("job_list");
	const { jobTypeName, setJobTypeName } = useJobListStore();
	const userContextStore = useUserContextStore();
	const { actions: toastActions } = useToast();
	const { actions, state } = useCreateJobMutation({
		onError: () => toastActions.error(t("toast.error")),
	});

	const onValueChange = (type: PackageType) => {
		const item: FacilitPackagesAvailable = {
			facilityId: Number(userContextStore.facilityId),
			package_type: type,
		};
		setJobTypeName(type);
		actions.execute(item);
	};

	return (
		<div className="w-full space-y-4">
			<h3 className="text-text-black-primary font-medium text-[16px]">
				{t("model.select_job_type")}
			</h3>

			<RadioGroupPrimitive.Root
				value={jobTypeName}
				onValueChange={onValueChange}
				className="flex flex-col sm:flex-row gap-3 w-full"
			>
				{/* Part-Time Option */}
				<ActionRadioItem
					value="PARTTIME"
					label={t("model.part_time")}
					className="py-4"
					isSelected={jobTypeName === "PARTTIME"}
					disabled={state.isLoading}
					icon={
						<IconChartBreakoutCircle
							className="size-5"
							color={jobTypeName === "PARTTIME" ? "#0B77C6" : "#6B747E"}
						/>
					}
				/>

				{/* Full-Time Option */}
				<ActionRadioItem
					value="FULLTIME"
					label={t("model.full_time")}
					isSelected={jobTypeName === "FULLTIME"}
					disabled={true}
					className="py-4"
					icon={
						<IconClockEdit
							className="size-5"
							color={jobTypeName === "FULLTIME" ? "#0B77C6" : "#6B747E"}
						/>
					}
				/>
			</RadioGroupPrimitive.Root>
		</div>
	);
};

SelectJobType.displayName = "SelectJobType";

export default SelectJobType;
