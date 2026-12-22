import { useEffect, useLayoutEffect } from "react";

/** useLayoutEffect in the browser, and a harmless useEffect while rendering on the server */
export const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
