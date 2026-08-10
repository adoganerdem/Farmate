import { UI, type Lang } from "@/lib/i18n";

interface Props {
  lang: Lang;
  onDismiss: () => void;
}

export default function Onboarding({ lang, onDismiss }: Props) {
  const ui = UI[lang];
  return (
    <div className="ob-overlay" role="dialog" aria-modal="true">
      <div className="ob-card">
        <div className="ob-title">{ui.obTitle}</div>
        <p className="ob-intro">{ui.obIntro}</p>
        <ul className="ob-steps">
          {ui.obSteps.map((s, i) => (
            <li key={i}>
              <span className="ob-ic">{s.icon}</span>
              <span>{s.text}</span>
            </li>
          ))}
        </ul>
        <button className="ob-cta" onClick={onDismiss}>
          {ui.obCta}
        </button>
        <p className="ob-legal">{ui.obLegal}</p>
      </div>
    </div>
  );
}
