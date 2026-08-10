"use client";

import { useEffect, useState } from "react";
import type { Crop, PlanModel } from "@/lib/types";
import { t, UI, type Lang } from "@/lib/i18n";
import {
  areaCount,
  perAreaRate,
  toPerAcre,
  unitLabel as unitLabelFn,
  type AreaUnit,
} from "@/lib/units";
import { emphasize } from "./emphasize";

type Scenario = number | null;
interface Result {
  low: Scenario;
  mid: Scenario;
  high: Scenario;
}

/** acres (land units) needed to hit an annual income from a monthly goal. */
function unitsNeeded(
  monthlyGoal: number,
  yieldPerUnit: number,
  pricePerUnit: number,
  costPerUnit: number
): Scenario {
  const annualGoal = monthlyGoal * 12;
  const profitPerUnit = yieldPerUnit * pricePerUnit - costPerUnit;
  if (profitPerUnit <= 0) return null;
  return Math.ceil(annualGoal / profitPerUnit);
}

function compute(plan: PlanModel, goal: number, price: number): Result {
  const lowPrice = Math.max(plan.priceFloor, price - plan.priceSpread);
  const highPrice = price + plan.priceSpread;
  return {
    low: unitsNeeded(goal, plan.yield.low, lowPrice, plan.costPerUnit),
    mid: unitsNeeded(goal, plan.yield.mid, price, plan.costPerUnit),
    high: unitsNeeded(goal, plan.yield.high, highPrice, plan.costPerUnit),
  };
}

function defaultBudget(plan: PlanModel | undefined): Record<string, number> {
  const m: Record<string, number> = {};
  (plan?.budgetLines ?? []).forEach((l) => {
    m[l.id] = l.amount;
  });
  return m;
}

interface PlanScreenProps {
  crop: Crop;
  lang: Lang;
  areaUnit: AreaUnit;
  onNavigate: (screen: string) => void;
}

export default function PlanScreen({
  crop,
  lang,
  areaUnit,
  onNavigate,
}: PlanScreenProps) {
  const plan = crop.detail?.plan;
  const ui = UI[lang];
  const locale = lang === "tr" ? "tr-TR" : "en-US";
  const planKey = `farmate:plan:${crop.id}`;
  const budgetKey = `farmate:budget:${crop.id}`;
  const actualKey = `farmate:actual:${crop.id}`;
  const decisionsKey = `farmate:decisions:${crop.id}`;

  const [goal, setGoal] = useState(4000);
  const [price, setPrice] = useState(plan?.price.default ?? 0);
  const [capital, setCapital] = useState(50000);
  const [result, setResult] = useState<Result | null>(null);
  const [amounts, setAmounts] = useState<Record<string, number>>(() =>
    defaultBudget(plan)
  );
  const [actuals, setActuals] = useState<Record<string, number>>({});
  const [choices, setChoices] = useState<Record<string, string>>({});
  const [tab, setTab] = useState<
    "setup" | "program" | "budget" | "decisions"
  >("setup");

  // Restore saved plan + budget on mount / crop change.
  useEffect(() => {
    if (!plan) return;
    try {
      const saved = window.localStorage.getItem(planKey);
      if (saved) {
        const data = JSON.parse(saved) as {
          goal: number;
          price: number;
          capital?: number;
        };
        setGoal(data.goal);
        setPrice(data.price);
        if (typeof data.capital === "number") setCapital(data.capital);
        setResult(compute(plan, data.goal, data.price));
      }
    } catch {
      /* no saved plan yet */
    }

    const base = defaultBudget(plan);
    try {
      const savedB = window.localStorage.getItem(budgetKey);
      if (savedB) {
        const parsed = JSON.parse(savedB) as Record<string, number>;
        plan.budgetLines.forEach((l) => {
          if (typeof parsed[l.id] === "number") base[l.id] = parsed[l.id];
        });
      }
    } catch {
      /* no saved budget yet */
    }
    setAmounts(base);

    try {
      const savedA = window.localStorage.getItem(actualKey);
      setActuals(savedA ? (JSON.parse(savedA) as Record<string, number>) : {});
    } catch {
      setActuals({});
    }

    const baseChoices: Record<string, string> = {};
    (crop.detail?.decisions ?? []).forEach((d) => {
      baseChoices[d.id] = d.options[0]?.id;
    });
    try {
      const savedC = window.localStorage.getItem(decisionsKey);
      if (savedC) {
        const parsed = JSON.parse(savedC) as Record<string, string>;
        (crop.detail?.decisions ?? []).forEach((d) => {
          if (parsed[d.id]) baseChoices[d.id] = parsed[d.id];
        });
      }
    } catch {
      /* no saved choices yet */
    }
    setChoices(baseChoices);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [crop.id]);

  if (!plan) return null;

  const areaLabel = unitLabelFn(areaUnit, lang); // singular, for "$/acre"
  const areaLabelPlural = unitLabelFn(areaUnit, lang, true); // for counts
  const fmtPrice = (p: number) => `${plan.currency}${p.toFixed(2)}/${plan.yieldUnit}`;
  const money = (n: number) =>
    `${plan.currency}${Math.round(n).toLocaleString(locale)}`;
  // Area helpers: data is per canonical acre; display converts to the chosen unit.
  const moneyArea = (perAcre: number) => money(perAreaRate(perAcre, areaUnit));
  const countArea = (acres: number) =>
    Math.round(areaCount(acres, areaUnit)).toLocaleString(locale);

  const onCalculate = () => {
    const next = compute(plan, goal, price);
    setResult(next);
    setTab("program");
    try {
      window.localStorage.setItem(planKey, JSON.stringify({ goal, price, capital }));
    } catch {
      /* storage unavailable, plan just won't persist */
    }
  };

  const updateAmount = (id: string, value: number) => {
    setAmounts((prev) => {
      const next = { ...prev, [id]: value };
      try {
        window.localStorage.setItem(budgetKey, JSON.stringify(next));
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  };

  const updateActual = (id: string, value: number) => {
    setActuals((prev) => {
      const next = { ...prev, [id]: value };
      try {
        window.localStorage.setItem(actualKey, JSON.stringify(next));
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  };

  const updateChoice = (decisionId: string, optionId: string) => {
    setChoices((prev) => {
      const next = { ...prev, [decisionId]: optionId };
      try {
        window.localStorage.setItem(decisionsKey, JSON.stringify(next));
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  };

  const resetBudget = () => {
    setAmounts(defaultBudget(plan));
    setActuals({});
    try {
      window.localStorage.removeItem(budgetKey);
      window.localStorage.removeItem(actualKey);
    } catch {
      /* ignore */
    }
  };

  const scenarioText = (n: Scenario) =>
    n === null ? ui.planNotViable : ui.planUnits(countArea(n), areaLabelPlural);

  const totalCost = plan.budgetLines.reduce(
    (sum, l) => sum + (amounts[l.id] ?? 0),
    0
  );
  const totalActual = plan.budgetLines.reduce(
    (sum, l) => sum + (actuals[l.id] ?? 0),
    0
  );
  const remaining = totalCost - totalActual;
  const revenue = plan.yield.mid * price;
  const profit = revenue - totalCost;

  // Bridge to the Grants tab: how far the capped microloan stretches at this budget.
  const capLoan = crop.detail?.incentives.find(
    (i) => typeof i.capAmount === "number"
  );
  const acresCovered =
    capLoan?.capAmount && totalCost > 0
      ? Math.floor(capLoan.capAmount / totalCost)
      : 0;

  // Capital-aware "realistic start" engine — region/crop-agnostic; every figure
  // comes from plan data, so an Italy data block runs this unchanged.
  const microCap = capLoan?.capAmount ?? 0;
  const fundOwn =
    plan.costPerUnit > 0 ? Math.floor(capital / plan.costPerUnit) : 0;
  const fundWithLoan =
    plan.costPerUnit > 0
      ? Math.floor((capital + microCap) / plan.costPerUnit)
      : 0;
  const profitBeforeRent = plan.yield.mid * price - plan.costPerUnit;
  const profitIfRent = profitBeforeRent - plan.landRentPerUnit;

  // Weave funding into the program: a starter loan + a cost-lowering program,
  // both pulled from data so any region's incentives flow through unchanged.
  const incForFund = crop.detail?.incentives ?? [];
  const fundLoan = incForFund.find((i) => i.kind === "loan");
  const fundHelp = incForFund.find(
    (i) => i.kind === "grant" || i.kind === "cost-share"
  );
  const fundList = [fundLoan, fundHelp].filter(
    (x): x is NonNullable<typeof x> => Boolean(x)
  );

  // Decision engine: chosen options add cost and shift yield (illustrative).
  const fmtPct = (n: number) => `${n > 0 ? "+" : ""}${n}`;
  const decisions = crop.detail?.decisions ?? [];
  let decExtraCost = 0;
  let decEffLow = 0;
  let decEffHigh = 0;
  decisions.forEach((d) => {
    const opt = d.options.find((o) => o.id === choices[d.id]) ?? d.options[0];
    if (opt) {
      decExtraCost += opt.cost;
      decEffLow += opt.yieldEffectPct.low;
      decEffHigh += opt.yieldEffectPct.high;
    }
  });
  const decProfitLow =
    plan.yield.mid * (1 + decEffLow / 100) * price -
    (plan.costPerUnit + decExtraCost);
  const decProfitHigh =
    plan.yield.mid * (1 + decEffHigh / 100) * price -
    (plan.costPerUnit + decExtraCost);

  return (
    <div className="screen">
      <div className="section-h">{ui.planTitle}</div>

      <div className="plan-tabs">
        <button
          type="button"
          className={"plan-tab" + (tab === "setup" ? " active" : "")}
          onClick={() => setTab("setup")}
        >
          {ui.planTabSetup}
        </button>
        <button
          type="button"
          className={"plan-tab" + (tab === "program" ? " active" : "")}
          onClick={() => setTab("program")}
        >
          {ui.planTabProgram}
        </button>
        <button
          type="button"
          className={"plan-tab" + (tab === "budget" ? " active" : "")}
          onClick={() => setTab("budget")}
        >
          {ui.planTabBudget}
        </button>
        <button
          type="button"
          className={"plan-tab" + (tab === "decisions" ? " active" : "")}
          onClick={() => setTab("decisions")}
        >
          {ui.planTabDecisions}
        </button>
      </div>

      {tab === "setup" && (
        <>
          <div className="tip-card" style={{ borderLeftColor: "var(--grass)" }}>
            {emphasize(ui.planIntro)}
          </div>

          <div className="plan-card">
        <label className="plan-label">{ui.planIncomeLabel}</label>
        <div className="plan-input-row">
          <span className="plan-prefix">{plan.currency}</span>
          <input
            type="number"
            className="plan-input"
            value={goal}
            min={0}
            step={100}
            onChange={(e) => setGoal(parseFloat(e.target.value) || 0)}
          />
          <span className="plan-suffix">{ui.planPerMonth}</span>
        </div>

        <label className="plan-label" style={{ marginTop: 16 }}>
          {ui.planPriceLabel(t(crop.name, lang))}
        </label>
        <div className="slider-row">
          <input
            type="range"
            min={plan.price.min}
            max={plan.price.max}
            step={plan.price.step}
            value={price}
            onChange={(e) => setPrice(parseFloat(e.target.value))}
          />
          <span className="slider-val">{fmtPrice(price)}</span>
        </div>
        <div className="plan-hint">
          {ui.planHint(
            plan.currency,
            plan.price.min.toFixed(2),
            plan.price.max.toFixed(2),
            plan.yieldUnit
          )}
        </div>

        <label className="plan-label" style={{ marginTop: 16 }}>
          {ui.capitalLabel}
        </label>
        <div className="plan-input-row">
          <span className="plan-prefix">{plan.currency}</span>
          <input
            type="number"
            className="plan-input"
            value={capital}
            min={0}
            step={1000}
            onChange={(e) => setCapital(parseFloat(e.target.value) || 0)}
          />
        </div>

        <button className="calc-btn" onClick={onCalculate}>
          {ui.planCalc}
        </button>
          </div>
        </>
      )}

      {tab === "program" && !result && (
        <div className="tip-card">{ui.planNeedCalc}</div>
      )}

      {tab === "program" && result && (
        <div>
          <div className="section-h" style={{ marginTop: 22 }}>
            {ui.planResultTitle}
          </div>
          <div className="scenario-card conservative">
            <div className="scenario-name">{ui.planTough}</div>
            <div>
              <div className="scenario-acres">{scenarioText(result.low)}</div>
              <div className="scenario-note">{ui.planToughNote}</div>
            </div>
          </div>
          <div className="scenario-card average">
            <div className="scenario-name">{ui.planAvg}</div>
            <div>
              <div className="scenario-acres">{scenarioText(result.mid)}</div>
              <div className="scenario-note">{ui.planAvgNote(crop.region.name)}</div>
            </div>
          </div>
          <div className="scenario-card good">
            <div className="scenario-name">{ui.planGood}</div>
            <div>
              <div className="scenario-acres">{scenarioText(result.high)}</div>
              <div className="scenario-note">{ui.planGoodNote}</div>
            </div>
          </div>
          <div className="source-note" style={{ marginTop: 14 }}>
            {ui.sourcePrefix}
            {plan.source.url ? (
              <a href={plan.source.url} target="_blank" rel="noopener noreferrer">
                {t(plan.source.label, lang)}
              </a>
            ) : (
              t(plan.source.label, lang)
            )}
            . {t(plan.disclaimer, lang)}
          </div>
        </div>
      )}

      {tab === "program" && result && (
        <>
          <div className="section-h" style={{ marginTop: 22 }}>
            {ui.programTitle}
          </div>
          <div className="program-card">
            <p className="program-line">
              {ui.programFundable(
                countArea(fundOwn),
                countArea(fundWithLoan),
                capLoan ? t(capLoan.name, lang) : "",
                areaLabelPlural
              )}
            </p>
            <p className={"program-warn " + (profitIfRent < 0 ? "bad" : "ok")}>
              {profitIfRent < 0
                ? ui.programRentWarn(
                    plan.currency,
                    Math.round(
                      perAreaRate(plan.landRentPerUnit, areaUnit)
                    ).toLocaleString(locale),
                    Math.round(
                      perAreaRate(-profitIfRent, areaUnit)
                    ).toLocaleString(locale),
                    areaLabel
                  )
                : ui.programRentOk(
                    plan.currency,
                    Math.round(
                      perAreaRate(profitIfRent, areaUnit)
                    ).toLocaleString(locale),
                    areaLabel
                  )}
            </p>

            <div className="program-ladder-title">{ui.programLadderTitle}</div>
            <ol className="ladder">
              {ui
                .programPhases(
                  countArea(fundOwn),
                  result.mid != null ? countArea(result.mid) : "—",
                  areaLabelPlural
                )
                .map((ph, i) => (
                  <li className={"ladder-item p" + i} key={i}>
                    <span className="ladder-tag">{ph.tag}</span>
                    <div className="ladder-body">
                      <div className="ladder-title">{ph.title}</div>
                      <p className="ladder-text">{ph.body}</p>
                    </div>
                  </li>
                ))}
            </ol>
            <p className="program-timeline">{ui.programTimeline}</p>

            {fundList.length > 0 && (
              <div className="program-fund">
                <span className="program-fund-label">{ui.programFundWith}</span>
                <div className="program-fund-chips">
                  {fundList.map((it) => (
                    <button
                      key={it.id}
                      type="button"
                      className="fund-chip"
                      onClick={() => onNavigate("grants")}
                    >
                      {it.emoji} {t(it.name, lang)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="source-note">
              {ui.sourcePrefix}
              {plan.landRentSource.url ? (
                <a
                  href={plan.landRentSource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t(plan.landRentSource.label, lang)}
                </a>
              ) : (
                t(plan.landRentSource.label, lang)
              )}
              . {t(plan.disclaimer, lang)}
            </div>
          </div>
        </>
      )}

      {tab === "budget" && (
        <>
          <div className="section-h" style={{ marginTop: 22 }}>
            {ui.budgetTitle(areaLabel)}
          </div>
          <div className="plan-card">
            <div className="plan-hint" style={{ marginTop: 0, marginBottom: 6 }}>
          {ui.budgetIntro}
        </div>

        <div className="budget-head">
          <span className="budget-head-label">{ui.budgetEstHead}</span>
          <span className="budget-head-label">{ui.budgetActHead}</span>
        </div>

        {plan.budgetLines.map((line) => (
          <div className="budget-row" key={line.id}>
            <span className="budget-label">{t(line.label, lang)}</span>
            <span className="budget-amount">
              <span className="cur">{plan.currency}</span>
              <input
                type="number"
                className="budget-input"
                value={Math.round(perAreaRate(amounts[line.id] ?? 0, areaUnit))}
                min={0}
                step={5}
                onChange={(e) =>
                  updateAmount(
                    line.id,
                    toPerAcre(parseFloat(e.target.value) || 0, areaUnit)
                  )
                }
              />
            </span>
            <span className="budget-amount">
              <span className="cur">{plan.currency}</span>
              <input
                type="number"
                className="budget-input"
                value={Math.round(perAreaRate(actuals[line.id] ?? 0, areaUnit))}
                min={0}
                step={5}
                onChange={(e) =>
                  updateActual(
                    line.id,
                    toPerAcre(parseFloat(e.target.value) || 0, areaUnit)
                  )
                }
              />
            </span>
          </div>
        ))}

        <div className="budget-summary">
          <div className="budget-sum total">
            <span>{ui.budgetCostLabel}</span>
            <span className="val">{moneyArea(totalCost)}</span>
          </div>
          <div className="budget-sum">
            <span>{ui.budgetActualLabel}</span>
            <span className="val">{moneyArea(totalActual)}</span>
          </div>
          <div className="budget-sum total">
            <span>{ui.budgetRemainingLabel}</span>
            <span
              className={
                "val " +
                (remaining >= 0 ? "budget-profit-pos" : "budget-profit-neg")
              }
            >
              {moneyArea(remaining)}
            </span>
          </div>
          <div className="budget-sum" style={{ marginTop: 6 }}>
            <span>{ui.budgetRevenueLabel}</span>
            <span className="val">{moneyArea(revenue)}</span>
          </div>
          <div className="budget-sum total">
            <span>{ui.budgetProfitLabel}</span>
            <span
              className={
                "val " + (profit >= 0 ? "budget-profit-pos" : "budget-profit-neg")
              }
            >
              {moneyArea(profit)}
            </span>
          </div>
        </div>

        <button className="budget-reset" onClick={resetBudget}>
          {ui.budgetReset}
        </button>
      </div>
      <div className="source-note">
        {ui.budgetReference(
          plan.currency,
          Math.round(perAreaRate(plan.costPerUnit, areaUnit)).toLocaleString(locale),
          areaLabel
        )}{" "}
        {t(plan.disclaimer, lang)}
      </div>
        </>
      )}

      {tab === "program" && result && capLoan?.capAmount && (
        <>
          <div className="section-h" style={{ marginTop: 22 }}>
            {ui.fundingTitle}
          </div>
          <div className="funding-card">
            <p className="funding-body">
              {ui.fundingBody(
                t(capLoan.name, lang),
                `${plan.currency}${capLoan.capAmount.toLocaleString(locale)}`,
                countArea(acresCovered),
                areaLabelPlural
              )}
            </p>
            <p className="funding-hint">{ui.fundingHint}</p>
            <button
              className="funding-cta"
              onClick={() => onNavigate("grants")}
            >
              {ui.fundingCta}
            </button>
          </div>
        </>
      )}

      {tab === "decisions" && (
        <>
          <div className="tip-card" style={{ borderLeftColor: "var(--grass)" }}>
            🧪 {ui.decisionsIntro}
          </div>
          {decisions.map((d) => {
            const chosen = choices[d.id] ?? d.options[0]?.id;
            return (
              <div className="decision-card" key={d.id}>
                <div className="decision-title">
                  {d.emoji} {t(d.title, lang)}
                </div>
                <div className="decision-options">
                  {d.options.map((o) => {
                    const selected = chosen === o.id;
                    const baseline =
                      o.cost === 0 &&
                      o.yieldEffectPct.low === 0 &&
                      o.yieldEffectPct.high === 0;
                    const meta = baseline
                      ? ui.decIncluded
                      : [
                          o.cost > 0
                            ? `+${plan.currency}${Math.round(
                                perAreaRate(o.cost, areaUnit)
                              ).toLocaleString(locale)}/${areaLabel}`
                            : null,
                          o.yieldEffectPct.low !== 0 ||
                          o.yieldEffectPct.high !== 0
                            ? `${fmtPct(o.yieldEffectPct.low)}–${fmtPct(
                                o.yieldEffectPct.high
                              )}% ${ui.decYieldShort}`
                            : null,
                        ]
                          .filter(Boolean)
                          .join(" · ");
                    return (
                      <button
                        key={o.id}
                        type="button"
                        className={
                          "decision-opt" + (selected ? " selected" : "")
                        }
                        onClick={() => updateChoice(d.id, o.id)}
                      >
                        <span className="decision-opt-label">
                          {t(o.label, lang)}
                        </span>
                        <span className="decision-opt-meta">{meta}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className="section-h" style={{ marginTop: 18 }}>
            {ui.decSummaryTitle(areaLabel)}
          </div>
          <div className="plan-card">
            <div className="budget-sum total">
              <span>{ui.decExtraCost}</span>
              <span className="val">+{moneyArea(decExtraCost)}</span>
            </div>
            <div className="budget-sum">
              <span>{ui.decYieldEffect}</span>
              <span className="val">
                {fmtPct(decEffLow)}–{fmtPct(decEffHigh)}%
              </span>
            </div>
            <div className="budget-sum total">
              <span>{ui.decProfitRange}</span>
              <span className="val">
                {moneyArea(decProfitLow)} – {moneyArea(decProfitHigh)}
              </span>
            </div>
          </div>
          <div className="source-note">{ui.decDisclaimer}</div>
        </>
      )}
    </div>
  );
}
