import type { Crop } from "@/lib/types";
import { t, UI, type Lang } from "@/lib/i18n";
import { emphasize } from "./emphasize";

export default function GuideScreen({ crop, lang }: { crop: Crop; lang: Lang }) {
  const detail = crop.detail;
  if (!detail) return null;
  const ui = UI[lang];
  const { guide } = detail;

  const now = new Date();
  const month = now.getMonth() + 1;
  const currentStageId = detail.calendar.stages.find((s) =>
    s.months.includes(month)
  )?.id;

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

      <div className="section-h" style={{ marginTop: 22 }}>
        {ui.guideCalendarYear(now.getFullYear())}
      </div>
      {!currentStageId && (
        <div className="tip-card" style={{ borderLeftColor: "var(--grass)", marginBottom: 12 }}>
          🗓️ {ui.calendarOffSeason}
        </div>
      )}
      <ol className="timeline">
        {detail.calendar.stages.map((stage) => {
          const isCurrent = stage.id === currentStageId;
          return (
            <li
              className={`tl-item ${stage.kind}${isCurrent ? " current" : ""}`}
              key={stage.id}
            >
              <span className="tl-dot">{stage.emoji}</span>
              <div className="tl-body">
                {isCurrent && <span className="tl-here">{ui.youAreHere}</span>}
                <div className="tl-title">{t(stage.title, lang)}</div>
                <span className="tl-window">{t(stage.window, lang)}</span>
                <ul className="tl-tasks">
                  {stage.tasks.map((task, i) => (
                    <li key={i}>{t(task, lang)}</li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="source-note">
        {ui.sourcePrefix}
        {detail.calendar.source.url ? (
          <a
            href={detail.calendar.source.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t(detail.calendar.source.label, lang)}
          </a>
        ) : (
          t(detail.calendar.source.label, lang)
        )}
        .
      </div>

      <div className="section-h" style={{ marginTop: 22 }}>
        {ui.guideSoilTitle}
      </div>
      <div className="icon-grid">
        {detail.soil.facts.map((fact) => (
          <div className="icon-card" key={fact.label.en}>
            <div className="emoji">{fact.emoji}</div>
            <div className="label">{t(fact.label, lang)}</div>
            <div className="value">{t(fact.value, lang)}</div>
          </div>
        ))}
      </div>
      <div className="tip-card" style={{ borderLeftColor: "var(--brown)" }}>
        🌍 {t(detail.soil.note, lang)}
      </div>
      {detail.soil.source.url && (
        <a
          className="soil-cta"
          href={detail.soil.source.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {ui.guideSoilCheck}
        </a>
      )}
      <div className="source-note">
        {ui.sourcePrefix}
        {t(detail.soil.source.label, lang)}.
      </div>

      <div className="section-h" style={{ marginTop: 22 }}>
        {ui.guideLandTitle}
      </div>
      <div className="tip-card" style={{ borderLeftColor: "var(--grass-deep)" }}>
        🏞️ {t(detail.land.note, lang)}
      </div>
      <ul className="land-tips">
        {detail.land.tips.map((tip, i) => (
          <li key={i}>{t(tip, lang)}</li>
        ))}
      </ul>
      {detail.land.source.url && (
        <a
          className="soil-cta"
          href={detail.land.source.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {ui.guideLandCheck}
        </a>
      )}
      <div className="source-note">
        {ui.sourcePrefix}
        {t(detail.land.source.label, lang)}.
      </div>
    </div>
  );
}
