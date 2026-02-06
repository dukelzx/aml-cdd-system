import type { RiskLevel } from "../Types/index";

export interface RiskBadgeProps {
  riskScore: number;
}

const RISK_STYLES: Record<RiskLevel, string> = {
  High: "bg-red-50 text-red-700 border-red-200",
  Medium: "bg-amber-50 text-amber-800 border-amber-200",
  Low: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

function getRiskLevel(score: number): RiskLevel {
  if (score >= 80) return "High";
  if (score >= 50) return "Medium";
  return "Low";
}

export function RiskBadge({ riskScore }: RiskBadgeProps) {
  const level = getRiskLevel(riskScore);
  return (
    <span
      className={[
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        RISK_STYLES[level],
      ].join(" ")}
    >
      {level}
    </span>
  );
}

export default RiskBadge;
