// Farmate core data model.
//
// Roadmap principle: crop / region / plan are *data*, never hardcoded logic.
// The pilot ships one fully-detailed crop (Iowa corn) but the shapes below are
// generic so adding a crop is a data task, not a code change.

/** Paid supplier content must be distinguishable from organic recommendations
 *  in the data model from day one (roadmap §4), even before any sponsor exists. */
export type Sponsorship = "organic" | "sponsored";

/** Every factual / safety claim carries an official source (roadmap §4). */
export interface Source {
  label: string;
  url?: string;
}

export interface Region {
  id: string; // e.g. "iowa-us"
  name: string; // e.g. "Iowa"
  country: string; // e.g. "USA"
}

/** Key planting facts shown as icon cards on the Guide screen. */
export interface GuideFact {
  emoji: string;
  label: string; // e.g. "Plant when"
  value: string; // e.g. "Mid Apr – Mid May"
}

export interface GuideTip {
  emoji: string;
  /** Plain text. Wrap emphasis in *asterisks* — the UI renders it bold. */
  text: string;
}

export interface ChecklistStep {
  id: string;
  label: string;
}

/** One frame of the gamified growing-plant progress animation. */
export interface GrowthStage {
  emoji: string;
  caption: string;
}

/**
 * Income-goal → land-scope calculator (roadmap Phase 2 [Core]).
 * Everything is a range: we never show a single confident number.
 */
export interface PlanModel {
  currency: string; // "$"
  unit: string; // land unit, e.g. "acre"
  yieldUnit: string; // e.g. "bu" (bushel)
  /** Estimated production cost per land unit. */
  costPerUnit: number;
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
  disclaimer: string;
}

/** A government/official funding program a beginner can pursue. */
export type IncentiveKind = "loan" | "grant" | "cost-share" | "tax-credit" | "insurance";

export interface Incentive {
  id: string;
  name: string; // e.g. "FSA Microloan"
  provider: string; // e.g. "USDA Farm Service Agency"
  emoji: string;
  kind: IncentiveKind;
  /** What the program is / does. */
  summary: string;
  /** Why it matters for a true beginner (the personalization farmers.gov lacks). */
  goodFor: string;
  /** Range/label only — never a promised figure. Optional. */
  amountLabel?: string;
  /** Official program page (roadmap: official sources only). */
  source: Source;
  /** Paid placements must be flagged distinctly from organic (roadmap §4). */
  sponsorship: Sponsorship;
}

/** Full teaching content for an available crop. */
export interface CropDetail {
  guide: {
    facts: GuideFact[];
    tip: GuideTip;
    source: Source;
  };
  plan: PlanModel;
  checklist: ChecklistStep[];
  growthStages: GrowthStage[];
  /** Curated funding programs for this crop + region. */
  incentives: Incentive[];
}

export interface Crop {
  id: string; // e.g. "corn-iowa"
  name: string; // e.g. "Corn"
  emoji: string; // e.g. "🌽"
  region: Region;
  /** false => shown locked / "coming soon" on Home. */
  available: boolean;
  sponsorship: Sponsorship;
  /** Present for available crops; omitted for "coming soon" cards. */
  detail?: CropDetail;
}
