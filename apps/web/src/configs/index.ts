import type { BusinessConfig } from "@/types";

import katliesNailBar from "./businesses/katlies-nail-bar.json";
import masteryBarbershop from "./businesses/mastery-barbershop.json";
import phHairStudio from "./businesses/phhairstudio.json";

export const BUSINESS_CONFIGS: Record<string, BusinessConfig> = {
  "katlies-nail-bar": katliesNailBar as unknown as BusinessConfig,
  "mastery-barbershop": masteryBarbershop as unknown as BusinessConfig,
  phhairstudio: phHairStudio as unknown as BusinessConfig,
};

export function loadBusinessConfig(subdomain: string): BusinessConfig | null {
  return BUSINESS_CONFIGS[subdomain] || null;
}

export function listAvailableSubdomains(): string[] {
  return Object.keys(BUSINESS_CONFIGS);
}
