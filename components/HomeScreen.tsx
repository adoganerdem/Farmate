import type { Crop } from "@/lib/types";
import { t, UI, type Lang } from "@/lib/i18n";

interface Props {
  crops: Crop[];
  activeCropId: string;
  onPick: (cropId: string) => void;
  lang: Lang;
}

export default function HomeScreen({ crops, activeCropId, onPick, lang }: Props) {
  const ui = UI[lang];
  const active = crops.find((c) => c.id === activeCropId);

  // Date-aware advisory: pick the alert for the current month.
  const month = new Date().getMonth() + 1;
  const alert = active?.detail?.alerts.find((a) => a.months.includes(month));

  return (
    <div className="screen">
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
    </div>
  );
}
