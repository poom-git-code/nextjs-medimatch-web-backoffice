import { useTranslation } from "react-i18next";
import { ActionSelect, Option } from "@components/shared/ActionSelect";
import { ActionInputDate } from "@components/shared/ActionInputDate";
import { useActivityLogStore } from "../hooks/useActivityLogStore";

const FilterSection = () => {
  const { t } = useTranslation("activity_log");
  const { actionTypeFilter, setActionTypeFilter, dateRange, setDateRange } = useActivityLogStore();

  const actionOptions: Option[] = [
    { label: t("filter.all"), value: "all" },
    { label: t("filter.edited_job"), value: "EDITED_JOB" },
    { label: t("filter.downloaded_cv"), value: "DOWNLOADED_CV" },
    { label: t("filter.viewed_cv"), value: "VIEWED_CV" },
  ];

  return (
    <div className="flex items-center gap-3">
      <div className="w-44">
        <ActionSelect
          label={t("filter.action")}
          placeholder={t("filter.action")}
          value={actionTypeFilter}
          onValueChange={setActionTypeFilter}
          options={actionOptions}
          contariner="pt-0"
          className="h-10 text-sm"
        />
      </div>
      <div className="w-44">
        <ActionInputDate
          label={t("filter.start_date")}
          value={dateRange.start}
          onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
          contariner="pt-0"
          className="h-10 text-sm"
        />
      </div>
      <div className="w-44">
        <ActionInputDate
          label={t("filter.end_date")}
          value={dateRange.end}
          onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
          contariner="pt-0"
          className="h-10 text-sm"
        />
      </div>
    </div>
  );
};

FilterSection.displayName = "FilterSection";
export { FilterSection };
