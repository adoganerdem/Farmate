# Farmate — Vision & Roadmap
*Working name — flagged for possible change (see Open Risks)*

## 1. Problem & Persona
People who want to start farming — from a young person moving back to rural life to a retiree growing tomatoes in a backyard — face total information asymmetry: what to grow, where, how much it costs, how to get funded, and how to sell it. Existing tools (Farmonaut, AGMRI, VYOM, AcreTrader, Traction Ag, Figured...) all assume you *already* have land and are optimizing operations. Nobody walks a true beginner from zero to first harvest.

**Primary persona (v1):** A novice/beginner farmer in the US, no prior experience, no land yet.

## 2. Pilot
**Region + product:** Iowa, USA — corn.
Chosen because Iowa is the #1 corn-producing US state with the richest public data (USDA NASS, Iowa State University Extension). Single region, single crop, kept narrow on purpose.

## 3. Design Direction
Playful, simple, FarmVille/Duolingo-like — not a finance-app look. Palette: grass green, milk white, wheat yellow, sparing apple red accents. Multi-screen app structure (Home / Guide / My Farm...), gamified progress (growing plant, streak, checklist).
→ First visual prototype built and approved as a starting point (2 iterations).

## 4. Core Principles (apply to every feature)
- **Not financial/investment/tax advice.** Awareness and education, framed like risk-return profiles — always disclosed as such.
- **Ranges, not promises.** Any financial projection shows best/average/worst-case scenarios, never a single confident number.
- **Official sources only** for factual/safety content (USDA NASS, USDA FSA, Iowa State Extension, NRCS Web Soil Survey, National Weather Service). No scraping random news sites for frost/flood/pest alerts.
- **Stay informational, not transactional**, until explicitly ready to cross into commerce (see Legal Watch-outs).
- **Architecture is generic from day one** (crop/animal/region as data, not hardcoded), even though pilot content stays narrow.
- **Sponsored vs. organic recommendations must be distinguishable** in the data model from the start, for when paid suppliers join later.

## 5. Feature List → Phases

### Phase 1 — MVP (built: prototype v1/v2)
- Pick a crop (Iowa corn only for now)
- Official planting window, basics, first-steps guide
- Day-1 gamified checklist + growing-plant progress

### Phase 2 — "The brain" (next up)
- **[Core]** Income-goal → scope calculator: land size, equipment, production needed to hit a stated income target, incl. subsidy impact (scenario ranges, not single numbers)
- Government incentives/grants/loans finder for the chosen product + scale (USDA FSA, SARE, microloans, VAPG...); later: pre-filled forms (user still submits)
- Budget tool: assumption → real budget once the farmer has actual inputs; budget-vs-actual tracking
- Full step-by-step teaching (Duolingo-style) + operational calendar (irrigation/spray/pruning)
- Proactive alerts: frost/pest/flood from official sources (NWS, state IPM networks)
- Land suitability info (NRCS Web Soil Survey) — informational only, no listings yet

### Phase 3 — Expansion
- Add more crops/animals/user types (tomato-growing retiree included) using the Phase-1 generic data model
- Land aggregator: Trivago-style search across real-estate/land listing sites (needs official API/data partnerships, not scraping)
- Sourcing guide for seed/fertilizer/tools/equipment, incl. buy-vs-rent-vs-2nd-hand-vs-lease advice
- Sales-channel advisor: risk-ranked routes to market (commodity buyer → farmers market → direct sale), geography/culture-aware
- Light content: local festivals/events, regional recipes

### Phase 4 — Monetization / Bazaar
- Paid supplier listings (seed, tools, land) — clearly marked as sponsored
- Land referral fees (once real-estate partnerships exist)
- Producer↔buyer direct trading/marketplace layer (cutting out middlemen) — the biggest lift: escrow, quality assurance, logistics, trust/dispute resolution all need solving first

## 6. Revenue Model
Free for farmer-users, always. Monetization lives entirely on the supply side (Phase 4): paid vendor/supplier listings, land referral fees, eventually transaction fees on the trading layer.

## 7. Open Risks / Legal Watch-outs (revisit before building each)
- **Land brokering:** fine to link out; taking a referral fee later likely triggers real-estate licensing in many US states — revisit before monetizing.
- **Scraping:** aggregating listings from real-estate sites needs official API/partnership, not scraping — ToS risk.
- **Tax content:** prepare/organize numbers, don't "file" on the user's behalf without a licensed partner.
- **Financial projections:** always ranges + "not financial advice" framing.
- **Name conflict:** an active Australian farming app is already called "Farmate" (plus "i-Farmate," an ag-robotics company) — rename before any public launch.

## 8. Competitive Landscape (for reference)
No single existing product matches the full "zero-to-farmer" vision. Closest partial overlaps:
- **FarmRaise, Figured** — budgeting + government funding help (Phase 2/5 overlap)
- **Farmonaut, AGMRI, VYOM, ORTH** — precision ag for people who already farm (wrong persona)
- **AcreTrader** — land marketplace/investment (wrong persona)
- **farmers.gov** — official incentive data, zero personalization/AI

## 9. Status
Phase 1 prototype exists (visual only, not a real backend/database/installable app). Next real engineering step: move to Claude Code to make stack decisions (likely start as a mobile-friendly web app, not native, to skip app-store overhead for early testing) and start building Phase 2 for real.
