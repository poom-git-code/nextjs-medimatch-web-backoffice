import { UserContext, UserContextValue } from "@providers/UserContextProvider";
import React from "react";

export default function useUserContext(): UserContextValue {
	const value = React.useContext(UserContext);
	if (!value)
		throw new Error(
			`useUserContext must be used within a Provider: ${UserContext.displayName}`,
		);
	return value;
}