import PackageCard from "@components/shared/PackageCard";
import { useCreateJobMutation } from "@features/job-list/hooks/useCreateJobMutation";
import { useJobListStore } from "@features/job-list/hooks/useJobListStore";
import { PackagesAvailable } from "@services/packageService";

const FacilityPackageCard = ({ data }: { data: PackagesAvailable[] }) => {
	const { setPackageId } = useJobListStore();
	const { state } = useCreateJobMutation({});

	const onSelect = (v: PackagesAvailable) => {
		if (state.isLoading) return;
		setPackageId(v.id);
	};

	return (
		<PackageCard
			containerStack="max-h-[37vh]"
			data={data}
			onClick={(v) => {
				onSelect(v);
			}}
		/>
	);
};

FacilityPackageCard.displayName = "FacilityPackageCard";

export default FacilityPackageCard;
