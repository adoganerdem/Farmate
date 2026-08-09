import type { Crop } from "@/lib/types";
import { t, UI, type Lang } from "@/lib/i18n";
import { emphasize } from "./emphasize";

export default function GuideScreen({ crop, lang }: { crop: Crop; lang: Lang }) {
  const detail = crop.detail;
  if (!detail) return null;
  const ui = UI[lang];
  const { guide } = detail;

  return (
    <div className="screen">
      <div className="section-h">
        {crop.emoji} {t(crop.name, lang)} {ui.guideSuffix}
      </div>
      <div className="icon-grid">
        {guide.facts.map((fact) => (
          <div className="icon-card" key={fact.label.en}>
            <div className="emoji">{fact.emoji}</div>
            <div className="label">{t(fact.label, lang)}</div>
            <div className="value">{t(fact.value, lang)}</div>
          </div>
        ))}
      </div>
      <div className="tip-card">
        {guide.tip.emoji} {emphasize(t(guide.tip.text, lang))}
      </div>
      <div className="source-note">
        {ui.sourcePrefix}
        {guide.source.url ? (
          <a href={guide.source.url} target="_blank" rel="noopener noreferrer">
            {t(guide.source.label, lang)}
          </a>
        ) : (
          t(guide.source.label, lang)
        )}
        .
      </div>
    </div>
  );
}
