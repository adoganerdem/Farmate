"use client";

import { useEffect, useState } from "react";
import type { Crop } from "@/lib/types";
import { DEFAULT_LANG, t, UI, type Lang } from "@/lib/i18n";
import {
  AREA_UNITS,
  detectAreaUnit,
  unitLabel,
  type AreaUnit,
} from "@/lib/units";
import HomeScreen from "./HomeScreen";
import GuideScreen from "./GuideScreen";
import PlanScreen from "./PlanScreen";
import GrantsScreen from "./GrantsScreen";
import FarmScreen from "./FarmScreen";
import Onboarding from "./Onboarding";

type Screen = "home" | "guide" | "plan" | "grants" | "farm";

const NAV_ORDER: Screen[] = ["home", "guide", "plan", "grants", "farm"];
const NAV_ICON: Record<Screen, string> = {
  home: "🏠",
  guide: "📖",
  plan: "💰",
  grants: "🏦",
  farm: "🌾",
};

interface Props {
  crops: Crop[];
  initialCropId: string;
}

export default function FarmateApp({ crops, initialCropId }: Props) {
  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  const [areaUnit, setAreaUnit] = useState<AreaUnit>("acre");
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [screen, setScreen] = useState<Screen>("home");
  const [activeCropId, setActiveCropId] = useState(initialCropId);
  const [doneIds, setDoneIds] = useState<string[]>([]);

  const ui = UI[lang];
  const activeCrop =
    crops.find((c) => c.id === activeCropId && c.available) ?? crops[0];
  const checklistKey = `farmate:checklist:${activeCrop.id}`;

  // Language: a saved preference wins; otherwise auto-detect from the browser
  // locale (a US visitor opens in English, a Turkish visitor in Turkish).
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("farmate:lang");
      if (saved === "en" || saved === "tr") {
        setLang(saved);
        return;
      }
      const nav = (navigator.language || "").toLowerCase();
      setLang(nav.startsWith("tr") ? "tr" : "en");
    } catch {
      /* ignore */
    }
  }, []);

  // Area unit: saved preference wins; otherwise detect from locale.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("farmate:areaUnit");
      if (saved === "acre" || saved === "hectare" || saved === "donum") {
        setAreaUnit(saved);
        return;
      }
      setAreaUnit(detectAreaUnit(navigator.language || ""));
    } catch {
      /* ignore */
    }
  }, []);

  // Show the welcome tour once, on first ever visit.
  useEffect(() => {
    try {
      if (!window.localStorage.getItem("farmate:onboarded")) {
        setShowOnboarding(true);
      }
    } catch {
      /* ignore */
    }
  }, []);

  // Keep <html lang> in sync for accessibility.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Load the saved checklist whenever the active crop changes.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(checklistKey);
      setDoneIds(saved ? (JSON.parse(saved) as string[]) : []);
    } catch {
      setDoneIds([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCrop.id]);

  const toggleLang = () => {
    setLang((prev) => {
      const next: Lang = prev === "tr" ? "en" : "tr";
      try {
        window.localStorage.setItem("farmate:lang", next);
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const dismissOnboarding = () => {
    setShowOnboarding(false);
    try {
      window.localStorage.setItem("farmate:onboarded", "1");
    } catch {
      /* ignore */
    }
  };

  const cycleUnit = () => {
    setAreaUnit((prev) => {
      const next =
        AREA_UNITS[(AREA_UNITS.indexOf(prev) + 1) % AREA_UNITS.length];
      try {
        window.localStorage.setItem("farmate:areaUnit", next);
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const toggleStep = (stepId: string) => {
    setDoneIds((prev) => {
      const next = prev.includes(stepId)
        ? prev.filter((id) => id !== stepId)
        : [...prev, stepId];
      try {
        window.localStorage.setItem(checklistKey, JSON.stringify(next));
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  };

  const pickCrop = (cropId: string) => {
    setActiveCropId(cropId);
    setScreen("guide");
  };

  return (
    <div className="app">
      <div className="topbar">
        <div className="topbar-row">
          <div className="logo">
            Farm<span>ate</span>
          </div>
          <div className="topbar-actions">
            <button
              type="button"
              className="lang-toggle"
              onClick={cycleUnit}
              aria-label="Change units"
            >
              📐 {unitLabel(areaUnit, lang)}
            </button>
            <button
              type="button"
              className="lang-toggle"
              onClick={toggleLang}
              aria-label="Change language"
            >
              🌐 {ui.langSwitchTo}
            </button>
            <div className="streak">{ui.streak(1)}</div>
          </div>
        </div>
        <div className="greeting">
          {ui.greetingHi}
          <b>{ui.greetingGo}</b>
        </div>
      </div>

      {screen === "home" && (
        <HomeScreen
          crops={crops}
          activeCropId={activeCrop.id}
          onPick={pickCrop}
          lang={lang}
          areaUnit={areaUnit}
          onNavigate={(s) => setScreen(s as Screen)}
        />
      )}
      {screen === "guide" && <GuideScreen crop={activeCrop} lang={lang} />}
      {screen === "plan" && (
        <PlanScreen
          crop={activeCrop}
          lang={lang}
          areaUnit={areaUnit}
          onNavigate={(s) => setScreen(s as Screen)}
        />
      )}
      {screen === "grants" && <GrantsScreen crop={activeCrop} lang={lang} />}
      {screen === "farm" && (
        <FarmScreen
          crop={activeCrop}
          doneIds={doneIds}
          onToggle={toggleStep}
          lang={lang}
        />
      )}

      <nav className="navbar">
        {NAV_ORDER.map((id) => (
          <button
            key={id}
            type="button"
            className={"navbtn" + (screen === id ? " active" : "")}
            onClick={() => setScreen(id)}
          >
            <span className="ic">{NAV_ICON[id]}</span>
            <span className="lb">{ui.nav[id]}</span>
          </button>
        ))}
      </nav>

      {showOnboarding && (
        <Onboarding lang={lang} onDismiss={dismissOnboarding} />
      )}
    </div>
  );
}
