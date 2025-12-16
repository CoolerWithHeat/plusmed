import { useEffect, useRef, type RefObject } from "react";

/**
 * Custom hook to detect clicks outside of a specified element
 * @param handler - Callback function to execute when clicking outside
 * @returns A ref object to attach to the element
 * @example 
 * const ref = useOutsideClick(() => setIsOpen(false))
 * return <div ref={ref}>Content</div>
 */
export function useOutsideClick<T extends HTMLElement = HTMLElement>(
	handler: (event: MouseEvent | TouchEvent) => void,
) {
	const ref = useRef<T>(null);

	useEffect(() => {
		const listener = (event: MouseEvent | TouchEvent) => {
			const element = ref.current;
			
			// Do nothing if clicking ref's element or descendent elements
			if (!element || element.contains(event.target as Node)) {
				return;
			}

			handler(event);
		};

		document.addEventListener("mousedown", listener);
		document.addEventListener("touchstart", listener);

		return () => {
			document.removeEventListener("mousedown", listener);
			document.removeEventListener("touchstart", listener);
		};
	}, [handler]);

	return ref;
}

/**
 * Alternative version that accepts an existing ref
 * @param ref - The ref object to monitor
 * @param handler - Callback function to execute when clicking outside
 * @example 
 * const ref = useRef<HTMLDivElement>(null)
 * useOutsideClickWithRef(ref, () => setIsOpen(false))
 * return <div ref={ref}>Content</div>
 */
export function useOutsideClickWithRef<T extends HTMLElement = HTMLElement>(
	ref: RefObject<T>,
	handler: (event: MouseEvent | TouchEvent) => void,
): void {
	useEffect(() => {
		const listener = (event: MouseEvent | TouchEvent) => {
			const element = ref.current;
			
			// Do nothing if clicking ref's element or descendent elements
			if (!element || element.contains(event.target as Node)) {
				return;
			}

			handler(event);
		};

		document.addEventListener("mousedown", listener);
		document.addEventListener("touchstart", listener);

		return () => {
			document.removeEventListener("mousedown", listener);
			document.removeEventListener("touchstart", listener);
		};
	}, [ref, handler]);
}
