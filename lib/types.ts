// Farmate core data model.
//
// Roadmap principle: crop / region / plan are *data*, never hardcoded logic.
// Every user-facing string is `Localized` ({ en, tr }) so a new language is a
// data change, not a code change. The pilot ships one fully-detailed crop.

import type { Localized } from "./i18n";

/** Paid supplier content must be distinguishable from organic recommendations
 *  in the data model from day one (roadmap §4), even before any sponsor exists. */
export type Sponsorship = "organic" | "sponsored";

/** Every factual / safety claim carries an official source (roadmap §4). */
export interface Source {
  label: Localized;
  url?: string;
}

export interface Region {
  id: string; // e.g. "iowa-us"
  name: string; // proper noun, same across languages, e.g. "Iowa"
  country: Localized; // e.g. { en: "USA", tr: "ABD" }
}

/** Key planting facts shown as icon cards on the Guide screen. */
export interface GuideFact {
  emoji: string;
  label: Localized;
  value: Localized;
}

export interface GuideTip {
  emoji: string;
  /** Wrap emphasis in *asterisks* — the UI renders it bold. */
  text: Localized;
}

export interface ChecklistStep {
  id: string;
  label: Localized;
}

/** One frame of the gamified growing-plant progress animation. */
export interface GrowthStage {
  emoji: string;
  caption: Localized;
}

/**
 * One editable budget line (cost per land unit). These are *starting estimates*
 * the farmer overrides with real numbers — not official per-category figures.
 */
export interface BudgetLine {
  id: string;
  label: Localized;
  amount: number;
}

/**
 * Income-goal → land-scope calculator (roadmap Phase 2 [Core]).
 * Everything is a range: we never show a single confident number.
 */
export interface PlanModel {
  currency: string; // "$"
  unit: Localized; // land unit, e.g. { en: "acre", tr: "akr" }
  yieldUnit: string; // e.g. "bu" (bushel)
  /** Official reference: total estimated production cost per land unit (excl. land). */
  costPerUnit: number;
  /** Typical cash rent per land unit — used to reconcile the "renting" reality. */
  landRentPerUnit: number;
  /** Source for landRentPerUnit. */
  landRentSource: Source;
  /** Editable starting-estimate budget lines summing ~costPerUnit. */
  budgetLines: BudgetLine[];
  /** Yield per land unit — tough / typical / good season. */
  yield: { low: number; mid: number; high: number };
  /** Sale price per yield unit; user slides within [min, max]. */
  price: { min: number; max: number; default: number; step: number };
  /** Price swing applied for the low/high scenarios around the chosen price. */
  priceSpread: number;
  /** Price never modelled below this floor. */
  priceFloor: number;
  source: Source;
  /** Always-visible "not financial advice" framing (roadmap §4). */
  disclaimer: Localized;
}

/** A government/official funding program a beginner can pursue. */
export type IncentiveKind = "loan" | "grant" | "cost-share" | "tax-credit" | "insurance";

export interface Incentive {
  id: string;
  name: Localized;
  provider: Localized;
  emoji: string;
  kind: IncentiveKind;
  /** What the program is / does. */
  summary: Localized;
  /** Why it matters for a true beginner (the personalization farmers.gov lacks). */
  goodFor: Localized;
  /** Range/label only — never a promised figure. Optional. */
  amountLabel?: Localized;
  /** Official hard cap in `currency` units, if the program has one (e.g. 50000).
   *  Lets features compute "covers ~N acres" without hardcoding the figure. */
  capAmount?: number;
  /** Official program page (roadmap: official sources only). */
  source: Source;
  /** Paid placements must be flagged distinctly from organic (roadmap §4). */
  sponsorship: Sponsorship;
}

/** One phase of the growing season, shown on the Guide timeline. */
export type SeasonKind = "prep" | "plant" | "grow" | "protect" | "harvest";

export interface SeasonStage {
  id: string;
  emoji: string;
  kind: SeasonKind;
  title: Localized;
  /** When this phase happens, e.g. { en: "Mid Apr – Mid May", tr: "..." }. */
  window: Localized;
  /** Calendar months (1-12) this stage spans — drives the "you are here" marker. */
  months: number[];
  /** A few concrete beginner tasks for the phase. */
  tasks: Localized[];
}

/** A seasonal, date-aware advisory. We surface the one matching the current
 *  month and always link to an official *live* source for real-time data. */
export interface SeasonAlert {
  id: string;
  /** Calendar months (1-12) this advisory applies to. */
  months: number[];
  emoji: string;
  title: Localized;
  body: Localized;
  /** Official live source to check now (e.g. National Weather Service). */
  source: Source;
}

/** One production choice with trade-offs (the decision/simulation engine).
 *  Effect numbers are illustrative estimates/ranges unless a Source grounds them —
 *  never presented as guarantees (legal-safety + no-fabrication principles). */
export interface DecisionOption {
  id: string;
  label: Localized;
  /** Extra cost per land unit (canonical acre); 0 for the baseline option. */
  cost: number;
  /** Estimated yield effect range, in percent (can be negative). */
  yieldEffectPct: { low: number; high: number };
}

export interface Decision {
  id: string;
  emoji: string;
  title: Localized;
  options: DecisionOption[];
}

/** Full teaching content for an available crop. */
export interface CropDetail {
  guide: {
    facts: GuideFact[];
    tip: GuideTip;
    source: Source;
  };
  /** Date-aware advisories; Home shows the one for the current month. */
  alerts: SeasonAlert[];
  /** Season timeline from soil prep to harvest. */
  calendar: {
    stages: SeasonStage[];
    source: Source;
  };
  /** Land & soil suitability (informational; points to NRCS Web Soil Survey). */
  soil: {
    facts: GuideFact[];
    note: Localized;
    source: Source;
  };
  /** How to find/lease first land with little capital (interim to Phase-3 finder). */
  land: {
    note: Localized;
    tips: Localized[];
    source: Source;
  };
  plan: PlanModel;
  checklist: ChecklistStep[];
  growthStages: GrowthStage[];
  /** Curated funding programs for this crop + region. */
  incentives: Incentive[];
  /** Production choices to simulate cost/yield trade-offs (illustrative). */
  decisions: Decision[];
}

export interface Crop {
  id: string; // e.g. "corn-iowa"
  name: Localized; // e.g. { en: "Corn", tr: "Mısır" }
  emoji: string; // e.g. "🌽"
  region: Region;
  /** false => shown locked / "coming soon" on Home. */
  available: boolean;
  sponsorship: Sponsorship;
  /** Present for available crops; omitted for "coming soon" cards. */
  detail?: CropDetail;
}
