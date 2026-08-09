"use client";

import { useEffect, useState } from "react";
import type { Crop } from "@/lib/types";
import HomeScreen from "./HomeScreen";
import GuideScreen from "./GuideScreen";
import PlanScreen from "./PlanScreen";
import GrantsScreen from "./GrantsScreen";
import FarmScreen from "./FarmScreen";

type Screen = "home" | "guide" | "plan" | "grants" | "farm";

const NAV: { id: Screen; icon: string; label: string }[] = [
  { id: "home", icon: "🏠", label: "Home" },
  { id: "guide", icon: "📖", label: "Guide" },
  { id: "plan", icon: "💰", label: "Plan" },
  { id: "grants", icon: "🏦", label: "Grants" },
  { id: "farm", icon: "🌾", label: "My Farm" },
];

interface Props {
  crops: Crop[];
  initialCropId: string;
}

export default function FarmateApp({ crops, initialCropId }: Props) {
  const [screen, setScreen] = useState<Screen>("home");
  const [activeCropId, setActiveCropId] = useState(initialCropId);
  const [doneIds, setDoneIds] = useState<string[]>([]);

  const activeCrop =
    crops.find((c) => c.id === activeCropId && c.available) ?? crops[0];
  const checklistKey = `farmate:checklist:${activeCrop.id}`;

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
          <div className="streak">🔥 Day 1</div>
        </div>
        <div className="greeting">
          Welcome, new farmer!
          <b>Let&apos;s grow something 🌱</b>
        </div>
      </div>

      {screen === "home" && (
        <HomeScreen
          crops={crops}
          activeCropId={activeCrop.id}
          onPick={pickCrop}
        />
      )}
      {screen === "guide" && <GuideScreen crop={activeCrop} />}
      {screen === "plan" && <PlanScreen crop={activeCrop} />}
      {screen === "grants" && <GrantsScreen crop={activeCrop} />}
      {screen === "farm" && (
        <FarmScreen crop={activeCrop} doneIds={doneIds} onToggle={toggleStep} />
      )}

      <nav className="navbar">
        {NAV.map((item) => (
          <button
            key={item.id}
            type="button"
            className={"navbtn" + (screen === item.id ? " active" : "")}
            onClick={() => setScreen(item.id)}
          >
            <span className="ic">{item.icon}</span>
            <span className="lb">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
