import { useRequireRoles } from "@hooks/useRequireRoles";
import { Roles } from "@shared/types/roles";
import { ActivityLogStoreProvider } from "../hooks/useActivityLogStore";
import React from "react";
import { FilterSection } from "../components/FilterSection";
import { ContentTable } from "../components/ContentTable";
import { useTranslation } from "react-i18next";

const Container: React.FC = () => {
  const { AuthorizedWrapper } = useRequireRoles([Roles.PARTNER_ADMIN], false);
  const { t } = useTranslation("activity_log");

  return (
    <AuthorizedWrapper fallback={<div>Unauthorized</div>}>
      <div className="bg-white rounded-[15px] h-full px-5 py-3.75 grid grid-rows-[auto_1fr] overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-info-blue-primary">{t("title")}</h1>
          <FilterSection />
        </div>
        <ContentTable />
      </div>
    </AuthorizedWrapper>
  );
};

const ActivityLogScreen: React.FC = () => (
  <ActivityLogStoreProvider>
    <Container />
  </ActivityLogStoreProvider>
);

ActivityLogScreen.displayName = "ActivityLogScreen";
export { ActivityLogScreen };
