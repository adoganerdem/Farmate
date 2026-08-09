import type { Crop } from "@/lib/types";
import { t, UI, type Lang } from "@/lib/i18n";

export default function GrantsScreen({ crop, lang }: { crop: Crop; lang: Lang }) {
  const detail = crop.detail;
  if (!detail) return null;
  const ui = UI[lang];
  const { incentives } = detail;

  return (
    <div className="screen">
      <div className="section-h">{ui.grantsTitle}</div>
      <div className="tip-card" style={{ borderLeftColor: "var(--grass)" }}>
        💡 {ui.grantsIntro(t(crop.name, lang), crop.region.name)}
      </div>

      {incentives.map((item) => (
        <div className={`grant-card ${item.kind}`} key={item.id}>
          <div className="grant-head">
            <span className="grant-emoji">{item.emoji}</span>
            <div>
              <div className="grant-title">{t(item.name, lang)}</div>
              <div className="grant-provider">{t(item.provider, lang)}</div>
            </div>
            <span className="grant-kind">
              {item.sponsorship === "sponsored"
                ? ui.grantsSponsored
                : ui.grantsKind[item.kind]}
            </span>
          </div>
          <div className="grant-summary">{t(item.summary, lang)}</div>
          <div className="grant-good">✅ {t(item.goodFor, lang)}</div>
          <div className="grant-foot">
            <span className="grant-amount">
              {item.amountLabel ? t(item.amountLabel, lang) : ""}
            </span>
            <a
              className="grant-link"
              href={item.source.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {ui.grantsLearnMore}
            </a>
          </div>
        </div>
      ))}

      <div className="source-note" style={{ marginTop: 6 }}>
        {ui.grantsFooter}
      </div>
    </div>
  );
}
