import { parse, isValid, format } from "date-fns";
import dayjs from "dayjs";
import utc from 'dayjs/plugin/utc'

dayjs.extend(utc)

/**
 * แปลงวันที่จาก string "DD/MM/YY" เป็น ISO String สำหรับส่ง API
 */
export const formatDateToISO = (dateStr: string | undefined): string | undefined => {
	if (!dateStr || dateStr === "" || dateStr.includes("DD/MM/YY")) return undefined;

	try {
		// ใช้ parse จาก date-fns เพื่ออ่าน format DD/MM/YY
		const parsedDate = parse(dateStr, "dd/MM/yy", new Date());

		if (!isValid(parsedDate)) return undefined;

		return parsedDate.toISOString();
	} catch (error) {
		console.error("Date parsing error:", error);
		return undefined;
	}
};

/**
 * แปลงวันที่จาก "DD/MM/YY" เป็น "YYYY-MM-DD 00:00:00" หรือ ISO Format ที่คงค่าเดิม
 */
export const formatDateForAPI = (dateStr: string | undefined): string | undefined => {
	if (!dateStr || dateStr === "" || dateStr.includes("DD/MM/YY")) return undefined;

	try {
		// 1. แปลง string เป็น Date object (ระบบจะมองเป็นเวลา 00:00:00 ของเครื่องเรา)
		const parsedDate = parse(dateStr, "dd/MM/yy", new Date());

		// 2. แทนที่จะใช้ .toISOString() ให้ใช้ format เพื่อคงค่าตัวเลขวันที่เดิมไว้
		// ส่งค่าไปเป็น "2026-03-05T00:00:00.000" (ไม่มีตัว Z ต่อท้าย)
		return format(parsedDate, "yyyy-MM-dd'T'HH:mm:ss.SSS");
	} catch (error) {
		console.error("Date formatting error:", error);
		return undefined;
	}
};

export const resolveTimeHHmmss = (date: Date, offset: number = 0) => {
	return dayjs.utc(date).utcOffset(-offset).format("HH:mm:ss");
};

/**
 * แปลงวันที่จาก native date input (YYYY-MM-DD) หรือ DD/MM/YY เป็น YYYY-MM-DD สำหรับส่ง API
 */
export const toApiDate = (dateStr: string): string | undefined => {
	if (!dateStr) return undefined;
	if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
	const [d, m, y] = dateStr.split("/").map(Number);
	if (isNaN(d) || isNaN(m) || isNaN(y)) return undefined;
	return `20${String(y).padStart(2, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
};
