export type PackageType = "FULLTIME" | "PARTTIME" | "";

export const packageTypeName: Record<string, string> = {
	FULLTIME: "Full-time",
	PARTTIME: "Part-time",
};

export const publishGroup: Record<string, string> = {
	hospital: "Same Department (Free)",
	["part-time"]: "Former Staff (Free)",
	system: "Qualified Mediact Users",
};

export type PackageLogsActionType = "BUY" | "USE" | "REFUND" | "EXPIRE";

export type FacilityPackageStatus = "APPROVED" | "EXPIRED";
