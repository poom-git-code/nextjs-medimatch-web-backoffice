export class ApiError extends Error {
	httpStatusCode: number;
	apiStatusCode: string | null;
	description: string;
	constructor(httpStatusCode: number, apiStatusCode: string | null, description: string) {
		super(
			`API Error with HTTP status ${httpStatusCode}, API status ${apiStatusCode}: ${description}`,
		);
		this.name = "ApiError";
		this.httpStatusCode = httpStatusCode;
		this.apiStatusCode = apiStatusCode;
		this.description = description;
	}
}

export class HandledApiError extends ApiError {
	constructor(apiStatusCode: string | null, description: string) {
		super(200, apiStatusCode, description);
	}
}

export class UnknownApiError extends ApiError {
	constructor(httpStatusCode: number, apiStatusCode: string | null, description: string) {
		super(httpStatusCode, apiStatusCode, description);
	}
}

export class ErrorIncorrectPassword extends HandledApiError {
	static readonly code = "1013";
	constructor(message: string) {
		super(ErrorIncorrectPassword.code, message);
	}
}

export class ErrorIncorrectUsername extends HandledApiError {
	static readonly code = "1014";
	constructor(message: string) {
		super(ErrorIncorrectUsername.code, message);
	}
}
