import type { CaseStatus } from "../Types/index";

export interface StatusBadgeProps {
  status: CaseStatus;
}

const STATUS_STYLES: Record<CaseStatus, string> = {
  New: "bg-blue-50 text-blue-700 border-blue-200",
  "In Review": "bg-indigo-50 text-indigo-700 border-indigo-200",
  "Pending Documents": "bg-amber-50 text-amber-800 border-amber-200",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Rejected: "bg-red-50 text-red-700 border-red-200",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        STATUS_STYLES[status],
      ].join(" ")}
    >
      {status}
    </span>
  );
}

export default StatusBadge;
