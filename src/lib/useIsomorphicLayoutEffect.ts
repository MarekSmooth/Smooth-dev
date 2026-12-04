import { useEffect, useLayoutEffect } from 'react';

// useLayoutEffect in the browser (measure before paint); plain useEffect during the build-time
// prerender, where layout effects never run anyway and React would only warn about them.
export const useIsomorphicLayoutEffect = typeof document !== 'undefined' ? useLayoutEffect : useEffect;
