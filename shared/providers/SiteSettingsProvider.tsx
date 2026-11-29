"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { SiteSettings } from "@/shared/utils/fetchSiteSettings";

const SiteSettingsContext = createContext<SiteSettings>({});

interface SiteSettingsProviderProps {
  settings: SiteSettings;
  children: ReactNode;
}

export function SiteSettingsProvider({
  settings,
  children,
}: SiteSettingsProviderProps) {
  return (
    <SiteSettingsContext.Provider value={settings}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettingsContext(): SiteSettings {
  return useContext(SiteSettingsContext);
}
