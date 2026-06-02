import React from "react";

/**
 * An enhanced version of `useRef` that allows you to create a ref with a factory function
 * inorder to avoid expensive computations or initializations on every render.
 * {@link https://18.react.dev/reference/react/useRef#avoiding-recreating-the-ref-content}
 */
export default function useFactoryRef<T>(factory: () => T): T {
	const ref = React.useRef<T | null>(null);
	if (ref.current === null) {
		ref.current = factory();
	}
	return ref.current;
}
