"use client";

import { useEffect, useState } from "react";
import type { Crop, PlanModel } from "@/lib/types";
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

export default function PlanScreen({ crop }: { crop: Crop }) {
  const plan = crop.detail?.plan;
  const storageKey = `farmate:plan:${crop.id}`;

  const [goal, setGoal] = useState(4000);
  const [price, setPrice] = useState(plan?.price.default ?? 0);
  const [result, setResult] = useState<Result | null>(null);

  // Restore a saved plan on mount, if any.
  useEffect(() => {
    if (!plan) return;
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const data = JSON.parse(saved) as { goal: number; price: number };
        setGoal(data.goal);
        setPrice(data.price);
        setResult(compute(plan, data.goal, data.price));
      }
    } catch {
      /* no saved plan yet */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [crop.id]);

  if (!plan) return null;

  const fmtPrice = (p: number) => `${plan.currency}${p.toFixed(2)}/${plan.yieldUnit}`;

  const onCalculate = () => {
    const next = compute(plan, goal, price);
    setResult(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ goal, price }));
    } catch {
      /* storage unavailable, plan just won't persist */
    }
  };

  const scenarioText = (n: Scenario) =>
    n === null
      ? "Not viable at this price"
      : `${n.toLocaleString()} ${plan.unit}s`;

  return (
    <div className="screen">
      <div className="section-h">💰 My Plan</div>
      <div className="tip-card" style={{ borderLeftColor: "var(--grass)" }}>
        🎯 Tell us your goal, we&apos;ll estimate how much land you&apos;d need.
        These are {emphasize("*ballpark ranges*")}, not a promise — real results
        depend on your soil, weather, and management.
      </div>

      <div className="plan-card">
        <label className="plan-label">Target monthly income</label>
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
          <span className="plan-suffix">/ mo</span>
        </div>

        <label className="plan-label" style={{ marginTop: 16 }}>
          Expected {crop.name.toLowerCase()} price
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
          Prices here range {plan.currency}
          {plan.price.min.toFixed(2)}–{plan.currency}
          {plan.price.max.toFixed(2)}/{plan.yieldUnit}. Slide to test scenarios,
          and check today&apos;s local price before deciding.
        </div>

        <button className="calc-btn" onClick={onCalculate}>
          Calculate my scope →
        </button>
      </div>

      {result && (
        <div>
          <div className="section-h" style={{ marginTop: 22 }}>
            📊 What this could take
          </div>
          <div className="scenario-card conservative">
            <div className="scenario-name">🌧️ Tough season</div>
            <div>
              <div className="scenario-acres">{scenarioText(result.low)}</div>
              <div className="scenario-note">Lower yield, lower price</div>
            </div>
          </div>
          <div className="scenario-card average">
            <div className="scenario-name">🌤️ Average season</div>
            <div>
              <div className="scenario-acres">{scenarioText(result.mid)}</div>
              <div className="scenario-note">
                Typical {crop.region.name} yield &amp; your price
              </div>
            </div>
          </div>
          <div className="scenario-card good">
            <div className="scenario-name">☀️ Good season</div>
            <div>
              <div className="scenario-acres">{scenarioText(result.high)}</div>
              <div className="scenario-note">Higher yield, higher price</div>
            </div>
          </div>
          <div className="source-note" style={{ marginTop: 14 }}>
            Based on{" "}
            {plan.source.url ? (
              <a href={plan.source.url} target="_blank" rel="noopener noreferrer">
                {plan.source.label}
              </a>
            ) : (
              plan.source.label
            )}
            . {plan.disclaimer}
          </div>
        </div>
      )}
    </div>
  );
}
