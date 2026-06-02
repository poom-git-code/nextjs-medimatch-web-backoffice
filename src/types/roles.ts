export enum Roles {
	// role type admin
	MEDIACT_ADMIN = "MediAct Admin",
	PARTNER_ADMIN = "Partner Admin",
	HOSPITAL_DIRECTOR = "Hospital Director",
	REGIONAL_HEALTH_DIRECTOR = "Regional Health Director",
	PERMANENT_SECRETARY = "Permanent Secretary",

	// role type occupation (unable to use this website in v2 won't see this role it will be convert to supervisor)
	// DOCTOR = 'Doctor',
	// NURSE = 'Nurse',
	// NURSE_PRACTICAL = 'Practical Nurse',
	// NURSE_ASSISTANT = 'Nursing Assistant',
	// PHARMACIST = 'PHARMACIST',

	// assume role from user role type occupation and be supervisor
	SUPERVISOR = "Supervisor", // not complatible with v1
	HUMAN_RESOURCE = "Human Resource",
}

export enum OccupationRoles {
	DOCTOR = "Doctor",
	NURSE = "Nurse",
	NURSE_PRACTICAL = "Practical Nurse",
	NURSE_ASSISTANT = "Nursing Assistant",
	PHARMACIST = "PHARMACIST",
}

export const getAssumedRole = (roleName?: string): Roles => {
	// 1. ตรวจสอบว่ามีค่า และค่านั้นอยู่ใน Enum Roles หรือไม่
	if (roleName && Object.values(Roles).includes(roleName as Roles)) {
		return roleName as Roles;
	}

	// 2. ถ้าไม่มีค่าหรือค่าไม่ถูกต้อง ให้คืนค่าเป็น SUPERVISOR ตาม Logic เดิม
	return Roles.SUPERVISOR;
};
