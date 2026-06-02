import { IconFilter } from "@assets/icons/Filter";
import { ActionButton } from "@components/shared/ActionButtons";
import { FilterListStoreProps, FilterPopover } from "@components/shared/FilterPopover";
import { useTranslation } from "react-i18next";
import { usePendingRequequestsStore } from "../hooks/usePendingRequequestsStore";
import { ActionInput } from "@components/shared/ActionInput";
import { IconSearch } from "@assets/icons/Search";
import { ActionDatePickerRange } from "@components/shared/ActionDatePickerRange";

const HearderPendinRequests = () => {
	const { t } = useTranslation("pending_requests");
	const { setAnchorEl, setPage, setSearchJob, searchJob, date, setDate, pendingRequestsLength } =
		usePendingRequequestsStore();

	const handleClick = (event: React.MouseEvent<HTMLElement>) => {
		setAnchorEl(event.currentTarget);
	};

	const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const value = event.target.value;
		setPage(1);
		setSearchJob(value);
	};

	return (
		<div className="flex flex-col gap-4 py-3">
			<h5 className="text-2xl font-semibold text-info-blue-primary">
				{t("pending_requests")} {pendingRequestsLength > 0 && `(${pendingRequestsLength})`}
			</h5>

			<div className="flex items-end gap-4">
				<div className="flex-1">
					<ActionInput
						label={t("input.search.label")}
						placeholder={t("input.search.placeholder")}
						suffixIcon={<IconSearch />}
						value={searchJob}
						onChange={handleSearchChange}
					/>
				</div>

				<div className="w-72">
					<ActionDatePickerRange
						label="Date"
						value={date}
						onChange={(range) => {
							setDate(range);
							setPage(1);
						}}
					/>
				</div>

				<div className="flex items-center pb-2">
					<ActionButton
						variant="normal"
						onClick={handleClick}
						className="px-6 py-2 h-10! bg-[#F8F9FA] hover:bg-gray-100 border-none rounded-lg flex items-center gap-2"
						style={{
							boxShadow:
								"0px 3px 1px -2px #00000033, 0px 2px 2px 0px #00000024, 0px 1px 5px 0px #0000001F",
						}}
					>
						<IconFilter className="w-5 h-5 text-gray-700" />
						<span className="font-medium text-[14px]">Filter</span>
					</ActionButton>

					<FilterPopover
						useFilterListStore={
							usePendingRequequestsStore as unknown as FilterListStoreProps["useFilterListStore"]
						}
					/>
				</div>
			</div>
		</div>
	);
};

HearderPendinRequests.displayName = "HearderPendinRequests";

export { HearderPendinRequests };
