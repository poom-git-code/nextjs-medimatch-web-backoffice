import { useCreateJobStore } from "@features/create-job/hooks/useCreateJobStore";
import PackageCardCredit from "./PackageCardCredit";
import { PackagesAvailable } from "@services/packageService";
import dayjs from "dayjs";
import { CreditSummarySection } from "./CreditSummarySection";

export const CreditDeduction = () => {
	const { packagePartTime } = useCreateJobStore();

	const data: PackagesAvailable = {
		id: packagePartTime?.id ?? 0,
		package: packagePartTime?.package ?? ({} as any),
		creditsTotal: packagePartTime?.creditsTotal ?? 0,
		creditsUsed: (packagePartTime?.creditsTotal ?? 0) - (packagePartTime?.creditsRemaining ?? 0),
		creditsRemaining: packagePartTime?.creditsRemaining ?? 0,
		activatedAt: dayjs(packagePartTime?.activatedAt).toISOString(),
		expiresAt: dayjs(packagePartTime?.expiresAt).toISOString(),
	};
	return (
		<div className="grid grid-cols-1 gap-6">
			<PackageCardCredit data={data} />
			<CreditSummarySection />
		</div>
	);
};
