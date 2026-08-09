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

  return (
    <div className="screen">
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
