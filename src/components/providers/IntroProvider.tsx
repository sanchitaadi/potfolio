"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

interface IntroContextValue {
  /** True once the loading transition has finished and content can animate in. */
  ready: boolean;
  markReady: () => void;
}

const IntroContext = createContext<IntroContextValue>({ ready: true, markReady: () => {} });

export function IntroProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => setReady(true), []);
  const value = useMemo(() => ({ ready, markReady }), [ready, markReady]);
  return <IntroContext.Provider value={value}>{children}</IntroContext.Provider>;
}

export const useIntro = () => useContext(IntroContext);
