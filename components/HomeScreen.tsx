import type { Crop } from "@/lib/types";

interface Props {
  crops: Crop[];
  activeCropId: string;
  onPick: (cropId: string) => void;
}

export default function HomeScreen({ crops, activeCropId, onPick }: Props) {
  const active = crops.find((c) => c.id === activeCropId);

  return (
    <div className="screen">
      <div className="section-h">🗺️ Pick your crop</div>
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
              <div className="name">{crop.name}</div>
              <div className="place">
                {crop.available
                  ? `${crop.region.name}, ${crop.region.country}`
                  : "Coming soon"}
              </div>
            </button>
          );
        })}
      </div>

      {active?.available && (
        <div className="banner">
          <span className="emoji">🚜</span>
          <p>
            You picked {active.name} in {active.region.name} — one of the best{" "}
            {active.name.toLowerCase()}-growing spots in the world. Tap the Guide
            tab to learn the basics.
          </p>
        </div>
      )}
    </div>
  );
}
