import type { Crop } from "@/lib/types";
import { emphasize } from "./emphasize";

export default function GuideScreen({ crop }: { crop: Crop }) {
  const detail = crop.detail;
  if (!detail) return null;
  const { guide } = detail;

  return (
    <div className="screen">
      <div className="section-h">
        {crop.emoji} {crop.name} — the basics
      </div>
      <div className="icon-grid">
        {guide.facts.map((fact) => (
          <div className="icon-card" key={fact.label}>
            <div className="emoji">{fact.emoji}</div>
            <div className="label">{fact.label}</div>
            <div className="value">{fact.value}</div>
          </div>
        ))}
      </div>
      <div className="tip-card">
        {guide.tip.emoji} {emphasize(guide.tip.text)}
      </div>
      <div className="source-note">
        Based on{" "}
        {guide.source.url ? (
          <a href={guide.source.url} target="_blank" rel="noopener noreferrer">
            {guide.source.label}
          </a>
        ) : (
          guide.source.label
        )}
        .
      </div>
    </div>
  );
}
