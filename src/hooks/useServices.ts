import { ServicesProvider, ServicesProviderContext } from "@providers/ServicesProvider";
import React from "react";

export function useServices(): ServicesProvider {
	const value = React.useContext(ServicesProviderContext);
	if (!value)
		throw new Error(
			`useServicesProvider must be used within a Provider: ${ServicesProviderContext.displayName}`,
		);
	return value;
}
