import { FacilityPackageStatus } from "@shared/types/packageType";

export const TAB_TO_STATUS: Record<string, FacilityPackageStatus> = {
    active: "APPROVED",
    expired: "EXPIRED",
};