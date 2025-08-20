"use client";

import { useEffect } from "react";

interface LocaleProviderProps {
  locale: string;
  children: React.ReactNode;
}

export function LocaleProvider({ locale, children }: LocaleProviderProps) {
  useEffect(() => {
    // Set the lang attribute on the html element
    document.documentElement.lang = locale;
  }, [locale]);

  return <>{children}</>;
}
