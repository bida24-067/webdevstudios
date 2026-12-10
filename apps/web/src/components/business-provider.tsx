"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { BusinessConfig } from "@/types";

interface BusinessContextType {
  config: BusinessConfig | null;
  isLoading: boolean;
}

const BusinessContext = createContext<BusinessContextType>({
  config: null,
  isLoading: true,
});

export function BusinessProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<BusinessConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Read business config from headers injected by middleware
    const configHeader = document.head
      .querySelector('meta[name="business-config"]')
      ?.getAttribute("content");

    if (configHeader) {
      try {
        setConfig(JSON.parse(configHeader));
      } catch {
        setConfig(null);
      }
    }
    setIsLoading(false);
  }, []);

  return (
    <BusinessContext.Provider value={{ config, isLoading }}>
      {children}
    </BusinessContext.Provider>
  );
}

export function useBusiness() {
  return useContext(BusinessContext);
}
