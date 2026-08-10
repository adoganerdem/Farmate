import { UI, type Lang } from "@/lib/i18n";

interface Props {
  lang: Lang;
  onClose: () => void;
}

export default function LegalModal({ lang, onClose }: Props) {
  const ui = UI[lang];
  return (
    <div className="ob-overlay" role="dialog" aria-modal="true">
      <div className="ob-card">
        <div className="ob-title">⚖️ {ui.legalTitle}</div>
        <ul className="legal-points">
          {ui.legalPoints.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
        <p className="legal-note">{ui.legalNote}</p>
        <button className="ob-cta" onClick={onClose}>
          {ui.legalClose}
        </button>
      </div>
    </div>
  );
}
