// Area-unit localization.
//
// All crop/plan data stays in the canonical land unit (acre). This module only
// converts for DISPLAY, so the calculation engine never changes. Mass (bushel)
// and currency (USD) are separate axes, untouched here.

import type { Lang, Localized } from "./i18n";

export type AreaUnit = "acre" | "hectare" | "donum";
export const AREA_UNITS: AreaUnit[] = ["acre", "hectare", "donum"];

/** Acres contained in one of each display unit. */
const ACRES_PER: Record<AreaUnit, number> = {
  acre: 1,
  hectare: 2.47105,
  donum: 0.247105, // Turkish dönüm = 1000 m²
};

const AREA_LABEL: Record<AreaUnit, { one: Localized; many: Localized }> = {
  acre: { one: { en: "acre", tr: "akr" }, many: { en: "acres", tr: "akr" } },
  hectare: {
    one: { en: "hectare", tr: "hektar" },
    many: { en: "hectares", tr: "hektar" },
  },
  donum: { one: { en: "dönüm", tr: "dönüm" }, many: { en: "dönüm", tr: "dönüm" } },
};

/** A land-area COUNT expressed in acres → the chosen display unit. */
export function areaCount(acres: number, u: AreaUnit): number {
  return acres / ACRES_PER[u];
}

/** A PER-ACRE rate → per-display-unit rate (e.g. $/acre → $/hectare). */
export function perAreaRate(perAcre: number, u: AreaUnit): number {
  return perAcre * ACRES_PER[u];
}

/** Inverse of perAreaRate — a per-display-unit rate back to per-acre (for saving edits). */
export function toPerAcre(perDisplay: number, u: AreaUnit): number {
  return perDisplay / ACRES_PER[u];
}

export function unitLabel(u: AreaUnit, lang: Lang, plural = false): string {
  const label = plural ? AREA_LABEL[u].many : AREA_LABEL[u].one;
  return label[lang] ?? label.en;
}

/** Default area unit from a browser locale: Turkey → dönüm, US → acre, else hectare. */
export function detectAreaUnit(locale: string): AreaUnit {
  const l = (locale || "").toLowerCase();
  if (l.startsWith("tr")) return "donum";
  if (l === "en" || l.startsWith("en-us") || l.endsWith("-us")) return "acre";
  return "hectare";
}
