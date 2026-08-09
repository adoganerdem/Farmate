import type { Crop, IncentiveKind } from "@/lib/types";

const KIND_LABEL: Record<IncentiveKind, string> = {
  loan: "Loan",
  grant: "Grant",
  "cost-share": "Cost-share",
  "tax-credit": "Tax credit",
  insurance: "Insurance",
};

export default function GrantsScreen({ crop }: { crop: Crop }) {
  const detail = crop.detail;
  if (!detail) return null;
  const { incentives } = detail;

  return (
    <div className="screen">
      <div className="section-h">🏦 Money & grants</div>
      <div className="tip-card" style={{ borderLeftColor: "var(--grass)" }}>
        💡 Funding you may qualify for as a {crop.region.name}{" "}
        {crop.name.toLowerCase()} beginner. Loans, grants, and cost-share from
        official programs — matched to your situation, not a generic list.
      </div>

      {incentives.map((item) => (
        <div className={`grant-card ${item.kind}`} key={item.id}>
          <div className="grant-head">
            <span className="grant-emoji">{item.emoji}</span>
            <div>
              <div className="grant-title">{item.name}</div>
              <div className="grant-provider">{item.provider}</div>
            </div>
            <span className="grant-kind">
              {item.sponsorship === "sponsored"
                ? "Sponsored"
                : KIND_LABEL[item.kind]}
            </span>
          </div>
          <div className="grant-summary">{item.summary}</div>
          <div className="grant-good">✅ {item.goodFor}</div>
          <div className="grant-foot">
            <span className="grant-amount">{item.amountLabel ?? ""}</span>
            <a
              className="grant-link"
              href={item.source.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Learn more →
            </a>
          </div>
        </div>
      ))}

      <div className="source-note" style={{ marginTop: 6 }}>
        Programs, amounts, and eligibility change — always confirm the current
        terms on the official page. Educational only, not financial advice.
      </div>
    </div>
  );
}
