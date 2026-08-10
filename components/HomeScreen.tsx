"use client";

import { useEffect, useState } from "react";
import type { Crop } from "@/lib/types";
import { t, UI, type Lang } from "@/lib/i18n";
import { areaCount, unitLabel, type AreaUnit } from "@/lib/units";
import LegalModal from "./LegalModal";

interface Props {
  crops: Crop[];
  activeCropId: string;
  onPick: (cropId: string) => void;
  lang: Lang;
  areaUnit: AreaUnit;
  onNavigate: (screen: string) => void;
}

interface SavedPlan {
  goal: number;
  price: number;
  capital: number;
}

export default function HomeScreen({
  crops,
  activeCropId,
  onPick,
  lang,
  areaUnit,
  onNavigate,
}: Props) {
  const ui = UI[lang];
  const locale = lang === "tr" ? "tr-TR" : "en-US";
  const active = crops.find((c) => c.id === activeCropId);

  const [project, setProject] = useState<SavedPlan | null>(null);
  const [doneCount, setDoneCount] = useState(0);
  const [showLegal, setShowLegal] = useState(false);

  // Read the saved project for the active crop (client-only, avoids hydration mismatch).
  useEffect(() => {
    try {
      const p = window.localStorage.getItem(`farmate:plan:${activeCropId}`);
      setProject(p ? (JSON.parse(p) as SavedPlan) : null);
      const c = window.localStorage.getItem(`farmate:checklist:${activeCropId}`);
      setDoneCount(c ? (JSON.parse(c) as string[]).length : 0);
    } catch {
      setProject(null);
      setDoneCount(0);
    }
  }, [activeCropId]);

  // Date-aware advisory: pick the alert for the current month.
  const month = new Date().getMonth() + 1;
  const alert = active?.detail?.alerts.find((a) => a.months.includes(month));

  const plan = active?.detail?.plan;
  const checklistTotal = active?.detail?.checklist.length ?? 0;
  const hasProject = !!(project && plan);
  const startScale =
    project && plan && plan.costPerUnit > 0
      ? Math.round(areaCount(project.capital / plan.costPerUnit, areaUnit))
      : 0;

  return (
    <div className="screen">
      {/* Project hero — the hook */}
      {hasProject ? (
        <div className="hero hero-active">
          <div className="hero-title">{ui.heroActiveTitle}</div>
          <div className="hero-line">
            {ui.heroActiveGoal(
              `${plan!.currency}${project!.goal.toLocaleString(locale)}`,
              startScale.toLocaleString(locale),
              unitLabel(areaUnit, lang, true)
            )}
          </div>
          <div className="hero-progress">
            {ui.heroActiveProgress(doneCount, checklistTotal)}
          </div>
          <button className="hero-cta" onClick={() => onNavigate("plan")}>
            {ui.heroActiveCta}
          </button>
        </div>
      ) : (
        <div className="hero">
          <div className="hero-title">{ui.heroStartTitle}</div>
          <div className="hero-line">{ui.heroStartBody}</div>
          <button className="hero-cta" onClick={() => onNavigate("plan")}>
            {ui.heroStartCta}
          </button>
        </div>
      )}

      {alert && (
        <div className="alert-card">
          <span className="alert-emoji">{alert.emoji}</span>
          <div className="alert-body">
            <span className="alert-badge">{ui.alertBadge}</span>
            <div className="alert-title">{t(alert.title, lang)}</div>
            <p className="alert-text">{t(alert.body, lang)}</p>
            {alert.source.url && (
              <a
                className="alert-link"
                href={alert.source.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ui.alertSourceCta}
              </a>
            )}
            <div className="alert-src">{t(alert.source.label, lang)}</div>
          </div>
        </div>
      )}

      <div className="section-h">{ui.homePick}</div>
      <div className="crop-grid">
        {crops.map((crop) => {
          const isActive = crop.available && crop.id === activeCropId;
          const className =
            "crop-card" +
            (isActive ? " active" : "") +
            (crop.available ? "" : " locked");
          return (
            <button
              key={crop.id}
              type="button"
              className={className}
              disabled={!crop.available}
              onClick={() => crop.available && onPick(crop.id)}
            >
              {!crop.available && <span className="lock">🔒</span>}
              <span className="emoji">{crop.emoji}</span>
              <div className="name">{t(crop.name, lang)}</div>
              <div className="place">
                {crop.available
                  ? `${crop.region.name}, ${t(crop.region.country, lang)}`
                  : ui.comingSoon}
              </div>
            </button>
          );
        })}
      </div>

      {active?.available && (
        <div className="banner">
          <span className="emoji">🚜</span>
          <p>{ui.homeBanner(t(active.name, lang), active.region.name)}</p>
        </div>
      )}

      <button
        type="button"
        className="legal-link"
        onClick={() => setShowLegal(true)}
      >
        {ui.legalLink}
      </button>

      {showLegal && (
        <LegalModal lang={lang} onClose={() => setShowLegal(false)} />
      )}
    </div>
  );
}
