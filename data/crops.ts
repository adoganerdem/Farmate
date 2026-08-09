import type { Crop } from "@/lib/types";

// ---------------------------------------------------------------------------
// Pilot crop: Iowa corn (roadmap §2). Fully detailed.
// All figures cite official sources; financial numbers are ranges, not promises.
// ---------------------------------------------------------------------------
const cornIowa: Crop = {
  id: "corn-iowa",
  name: "Corn",
  emoji: "🌽",
  region: { id: "iowa-us", name: "Iowa", country: "USA" },
  available: true,
  sponsorship: "organic",
  detail: {
    guide: {
      facts: [
        { emoji: "📅", label: "Plant when", value: "Mid Apr – Mid May" },
        { emoji: "🌡️", label: "Soil temp", value: "Above 50°F" },
        { emoji: "⏳", label: "Grows in", value: "100–120 days" },
        { emoji: "🌾", label: "Harvest", value: "Late Sep – Oct" },
      ],
      tip: {
        emoji: "🧑‍🌾",
        text: "*Farmer tip:* Don't go by the calendar alone — stick your hand (or a thermometer) in the soil. Once it's steady above 50°F, it's go time. Planting a little early beats planting late.",
      },
      source: {
        label: "USDA & Iowa State University Extension guidance",
        url: "https://crops.extension.iastate.edu/",
      },
    },
    plan: {
      currency: "$",
      unit: "acre",
      yieldUnit: "bu",
      // ISU Extension "Estimated Costs of Crop Production in Iowa – 2026",
      // corn following soybeans, statewide average.
      costPerUnit: 679,
      // bu/acre — Iowa trend-yield ballpark.
      yield: { low: 170, mid: 200, high: 225 },
      price: { min: 3.0, max: 5.5, default: 4.2, step: 0.1 },
      priceSpread: 0.4,
      priceFloor: 3.0,
      source: {
        label:
          "Iowa State University Extension — Estimated Costs of Crop Production in Iowa, 2026 (~$679/acre) with a ~200 bu/acre trend yield",
        url: "https://www.extension.iastate.edu/agdm/crops/html/a1-20.html",
      },
      disclaimer:
        "Not financial advice — a starting point for your own planning. Real results depend on your soil, weather, and management.",
    },
    checklist: [
      { id: "soil-test", label: "Get a soil test done" },
      { id: "soil-temp", label: "Check my soil temperature" },
      { id: "pick-seed", label: "Pick my seed" },
      { id: "plant", label: "Plant when soil is ready" },
      { id: "scout", label: "Check my field every week" },
    ],
    growthStages: [
      { emoji: "🌱", caption: "Just getting started!" },
      { emoji: "🌿", caption: "Nice, roots are going down." },
      { emoji: "🌾", caption: "Halfway there — keep going!" },
      { emoji: "🌽", caption: "Almost ready to plant!" },
      { emoji: "🌽", caption: "You did it — ready to grow! 🎉" },
    ],
    // Curated funding for an Iowa beginner. Facts verified against official
    // program pages (Aug 2026); we link out rather than quote changing terms.
    incentives: [
      {
        id: "fsa-microloan",
        name: "FSA Microloan",
        provider: "USDA Farm Service Agency",
        emoji: "🌱",
        kind: "loan",
        summary:
          "A small, beginner-friendly government loan for operating costs like seed, fertilizer, tools, and rent — with lighter experience requirements than a bank.",
        goodFor:
          "Often the very first credit a new farmer can actually get. Interest is capped at 5% for beginning farmers.",
        amountLabel: "Up to $50,000",
        source: {
          label: "USDA FSA — Microloan Programs",
          url: "https://www.fsa.usda.gov/resources/farm-loan-programs/microloans",
        },
        sponsorship: "organic",
      },
      {
        id: "fsa-beginning-ownership",
        name: "Beginning Farmer Farm Ownership Loan",
        provider: "USDA Farm Service Agency",
        emoji: "🏡",
        kind: "loan",
        summary:
          "Direct government financing to buy your first farmland or make a down payment when a commercial bank turns you down.",
        goodFor:
          "Built specifically for people with no land yet — your exact situation. Can pair with a Down Payment loan.",
        source: {
          label: "USDA FSA — Beginning Farmers and Ranchers Loans",
          url: "https://www.fsa.usda.gov/resources/beginning-farmers-and-ranchers-loans",
        },
        sponsorship: "organic",
      },
      {
        id: "sare-farmer-grant",
        name: "SARE Farmer/Rancher Grant",
        provider: "USDA SARE — North Central Region",
        emoji: "🔬",
        kind: "grant",
        summary:
          "Grant money (not a loan — you don't pay it back) to try a new practice on your own farm and share what you learn.",
        goodFor:
          "A low-risk way to fund a small experiment on your corn ground, e.g. testing cover crops or a planting date.",
        amountLabel: "Grants for on-farm trials",
        source: {
          label: "USDA SARE — North Central Region",
          url: "https://northcentral.sare.org/grants/",
        },
        sponsorship: "organic",
      },
      {
        id: "nrcs-eqip",
        name: "EQIP Conservation Cost-Share",
        provider: "USDA Natural Resources Conservation Service",
        emoji: "🌾",
        kind: "cost-share",
        summary:
          "The government pays part of the cost when you adopt conservation practices like cover crops or nutrient management.",
        goodFor:
          "Turns 'good for the soil' into 'good for the budget' — helps offset improvements on your corn acres.",
        source: {
          label: "USDA — Conservation programs (NRCS EQIP)",
          url: "https://www.farmers.gov/conservation",
        },
        sponsorship: "organic",
      },
      {
        id: "iowa-beginning-loan",
        name: "Iowa Beginning Farmer Loan Program",
        provider: "Iowa Economic Development & Finance Authority",
        emoji: "🚜",
        kind: "loan",
        summary:
          "State-backed, reduced-rate financing to buy farmland, machinery, or breeding livestock in Iowa.",
        goodFor:
          "Iowa-specific rates run well below market (about 3.5% in 2026) — stacks on top of the federal options above.",
        amountLabel: "Reduced-rate (~3.5%, 2026)",
        source: {
          label: "Opportunity Iowa — Beginning Farmer Loan Program",
          url: "https://opportunityiowa.gov/business/small-business-entrepreneurs/beginning-farmers/beginning-farmer-loan-program",
        },
        sponsorship: "organic",
      },
      {
        id: "iowa-beginning-tax-credit",
        name: "Iowa Beginning Farmer Tax Credit",
        provider: "Iowa Economic Development & Finance Authority",
        emoji: "🧾",
        kind: "tax-credit",
        summary:
          "Gives the landowner a state tax credit for leasing their land or equipment to a beginning farmer — so it's an incentive that helps you rent.",
        goodFor:
          "A negotiating tool: it makes landowners more willing to lease to a newcomer with no land of their own.",
        source: {
          label: "Opportunity Iowa — Beginning Farmer Tax Credit Program",
          url: "https://opportunityiowa.gov/business/small-business-entrepreneurs/beginning-farmers/beginning-farmer-tax-credit-program",
        },
        sponsorship: "organic",
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// "Coming soon" crops — data-only placeholders for the Home grid.
// They become fully-featured just by adding a `detail` block (Phase 3).
// ---------------------------------------------------------------------------
const soybeansIowa: Crop = {
  id: "soybeans-iowa",
  name: "Soybeans",
  emoji: "🫘",
  region: { id: "iowa-us", name: "Iowa", country: "USA" },
  available: false,
  sponsorship: "organic",
};

const hogsIowa: Crop = {
  id: "hogs-iowa",
  name: "Hogs",
  emoji: "🐖",
  region: { id: "iowa-us", name: "Iowa", country: "USA" },
  available: false,
  sponsorship: "organic",
};

const applesIowa: Crop = {
  id: "apples-iowa",
  name: "Apples",
  emoji: "🍎",
  region: { id: "iowa-us", name: "Iowa", country: "USA" },
  available: false,
  sponsorship: "organic",
};

/** The full catalog rendered on Home, in display order. */
export const crops: Crop[] = [cornIowa, soybeansIowa, hogsIowa, applesIowa];

/** The crop the app opens on. First available crop wins. */
export const defaultCrop: Crop =
  crops.find((c) => c.available) ?? crops[0];

export function getCrop(id: string): Crop | undefined {
  return crops.find((c) => c.id === id);
}
