import { Roles } from "@shared/types/roles";

export const formatRole = (role: Roles): string => {
	switch (role) {
		case Roles.PARTNER_ADMIN:
			return "Super Admin";
		default:
			return "Admin";
	}
};

/**
 * Format a currency amount to a localized string
 * @param amount - Currency amount
 * @param digits - Number of decimal places (default: 2)
 * @returns Formatted currency string (e.g., "1,234.56")
 */
export function formatCurrency(amount: number, digits: number = 2) {
	return new Intl.NumberFormat("th-TH", {
		minimumFractionDigits: digits,
	}).format(amount);
}

/**
 * Format a timestamp to a readable date string
 * @param timestamp - Unix timestamp in milliseconds
 * @returns Formatted date string in "DD/MM/YYYY, HH:mm" format
 */
export const formatTimestamp = (timestamp: number): string => {
	if (!timestamp) return "--";
	const date = new Date(timestamp);

	const day = String(date.getDate()).padStart(2, "0");
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const year = date.getFullYear();
	const hours = String(date.getHours()).padStart(2, "0");
	const minutes = String(date.getMinutes()).padStart(2, "0");

	return `${day}/${month}/${year}, ${hours}:${minutes}`;
};

/**
 * Format a date to a readable date string with time
 * @param date - Date to format
 * @returns Formatted date string in "DD/MM/YYYY, HH:mm" format
 */
export const formatDateWithTime = (date: Date): string => {
	if (!date) return "--";

	const day = String(date.getDate()).padStart(2, "0");
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const year = date.getFullYear();
	const hours = String(date.getHours()).padStart(2, "0");
	const minutes = String(date.getMinutes()).padStart(2, "0");

	return `${day}/${month}/${year}, ${hours}:${minutes}`;
};

/**
 * Format a number in a compact way (e.g., 1k, 10k, 1m)
 * @param num - Number to format
 * @returns Formatted string representation of the number
 */
export const formatCompactNumber = (num: number): string => {
	if (num < 1000) return num.toString();

	const units = ["k", "m", "b", "t"];
	const order = Math.floor(Math.log10(num) / 3);

	if (order === 0) return num.toString();

	const unit = units[order - 1];
	const value = num / Math.pow(1000, order);

	// Remove decimal if it's .0
	const formattedValue = value % 1 === 0 ? value.toString() : value.toFixed(1);

	return `${formattedValue}${unit}`;
};

/**
 * Parse a date string in DD/MM/YYYY format to a Date object
 * @param dateString - Date string in "DD/MM/YYYY" format
 * @returns Date object or null if parsing fails
 */
export function parseDate(dateString: string): Date | null {
	// Parse date in DD/MM/YYYY format
	const parts = dateString.split("/");
	if (parts.length !== 3) return null;

	const day = parseInt(parts[0], 10);
	const month = parseInt(parts[1], 10) - 1; // Month is 0-indexed
	const year = parseInt(parts[2], 10);

	if (isNaN(day) || isNaN(month) || isNaN(year)) return null;

	const date = new Date(year, month, day);
	return date;
}

/**
 * Format a date in DD/MM/YY format
 * @param date - Date to format
 * @returns Formatted date string in "DD/MM/YY" format
 */
export function formatDateShort(date: Date): string {
	const day = String(date.getDate()).padStart(2, "0");
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const year = date.getFullYear().toString().slice(-2);
	return `${day}/${month}/${year}`;
}

/**
 * Format a date in DD/MM/YYYY format
 * @param date - Date to format
 * @returns Formatted date string in "DD/MM/YYYY" format
 */
export function formatDate(date: Date): string {
	const day = String(date.getDate()).padStart(2, "0");
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const year = date.getFullYear();
	return `${day}/${month}/${year}`;
}

/**
 * Format minutes to human readable format (e.g., 65m -> 1h 5m)
 * @param min - Minutes to format
 * @returns Formatted string representation of the minutes
 */
/**
 * Format a time string in "H:MM" or "HH:MM" 24-hour format to AM/PM display format
 * @param time - Time string in "H:MM" or "HH:MM" format (e.g., "8:00", "16:30")
 * @returns Formatted time string (e.g., "8.00 AM", "4.30 PM")
 */
export const formatTimeToAmPm = (time: string): string => {
	if (!time) return "--";
	const [hourStr, minuteStr] = time.split(":");
	const hour = parseInt(hourStr, 10);
	const minute = minuteStr ?? "00";
	if (isNaN(hour)) return "--";
	const period = hour < 12 ? "AM" : "PM";
	const displayHour = hour % 12 === 0 ? 12 : hour % 12;
	return `${displayHour}.${minute} ${period}`;
};

export const formatMinutesToHumanReadable = (min: number): string => {
  const h = Math.floor(min / 60);
  const m = min % 60;

  return [
    h > 0 ? `${h}h` : null,
    m > 0 ? `${m}m` : null
  ].filter(Boolean).join(" ") || "--";
}

/**
 * Format a date in "DD MMM YYYY" format (e.g., "01 Apr 2026")
 * @param date - Date to format
 * @returns Formatted date string (e.g., "01 Apr 2026")
 */
export function formatDateLong(date: Date): string {
	const day = String(date.getDate()).padStart(2, "0");
	const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
	const month = monthNames[date.getMonth()];
	const year = date.getFullYear();
	return `${day} ${month} ${year}`;
}

/**
 * Format a Date to 24-hour time string in "HH:mm" format (e.g., "14:30")
 * @param date - Date to format
 * @returns Formatted time string (e.g., "14:30")
 */
export function formatTimeHHMM(date: Date): string {
	const hours = String(date.getHours()).padStart(2, "0");
	const minutes = String(date.getMinutes()).padStart(2, "0");
	return `${hours}:${minutes}`;
}

/**
 * Format a Date to "DD MMM YYYY HH:mm:ss" format (e.g., "12 Sep 2026 11:02:25")
 * @param date - Date to format
 * @returns Formatted date-time string with seconds
 */
export function formatDateLongWithTime(date: Date): string {
	const seconds = String(date.getSeconds()).padStart(2, "0");
	return `${formatDateLong(date)} ${formatTimeHHMM(date)}:${seconds}`;
}