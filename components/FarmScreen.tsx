import type { Crop } from "@/lib/types";
import { t, UI, type Lang } from "@/lib/i18n";

interface Props {
  crop: Crop;
  doneIds: string[];
  onToggle: (stepId: string) => void;
  lang: Lang;
}

export default function FarmScreen({ crop, doneIds, onToggle, lang }: Props) {
  const detail = crop.detail;
  if (!detail) return null;
  const ui = UI[lang];

  const { checklist, growthStages } = detail;
  const total = checklist.length;
  const done = doneIds.length;
  const stageIdx = Math.max(0, done - 1);
  const stage = growthStages[Math.min(stageIdx, growthStages.length - 1)];

  return (
    <div className="screen">
      <div className="section-h">{ui.farmTitle}</div>
      <div className="plant-stage">
        <span className="plant-emoji">{done === 0 ? "🌱" : stage.emoji}</span>
        <div className="plant-caption">{t(stage.caption, lang)}</div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${total ? (done / total) * 100 : 0}%` }}
          />
        </div>
        <div className="progress-label">{ui.progress(done, total)}</div>
      </div>
      <ul className="checklist">
        {checklist.map((step) => {
          const isDone = doneIds.includes(step.id);
          return (
            <li
              key={step.id}
              className={isDone ? "done" : undefined}
              onClick={() => onToggle(step.id)}
            >
              <div className="box">{isDone ? "✓" : ""}</div>
              <span className="txt">{t(step.label, lang)}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
