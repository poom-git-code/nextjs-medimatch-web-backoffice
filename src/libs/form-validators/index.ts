import { isValidPhoneNumber, parsePhoneNumberWithError } from "libphonenumber-js";
import z from "zod";

export const ValidateTHPhoneNumber = (s: string) => {
	try {
		const phoneNumber = parsePhoneNumberWithError(s, "TH");
		return isValidPhoneNumber(phoneNumber.number.toString());
	} catch {
		return false;
	}
};

export const validateNotEmptyString = (value: string) => z.string().min(1).safeParse(value).success;
export const validateIsNumberString = (value: string) =>
	z
		.string()
		.regex(/^[0-9]*$/)
		.safeParse(value).success;

export const validateIsNumber = (value: string) => z.number().safeParse(value).success;
export const validateIsEmail = (value: string) => z.string().email().safeParse(value).success;