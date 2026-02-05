/**
 * Risk classification level for a case.
 */
export type RiskLevel = "Low" | "Medium" | "High";

/**
 * Current workflow status of a case.
 */
export type CaseStatus =
  | "New"
  | "In Review"
  | "Pending Documents"
  | "Completed"
  | "Rejected";

/**
 * Represents a beneficial owner or related party of a company.
 */
export interface Owner {
  /** Unique identifier for the owner. */
  id: string;
  /** Full name of the owner. */
  name: string;
  /** Ownership share as a number between 0 and 100 (percentage). */
  ownershipPercentage: number;
  /** Whether the owner is a politically exposed person (PEP). */
  isPep: boolean;
}

/**
 * Represents an AML/CDD case for a company.
 */
export interface Case {
  /** Unique identifier for the case. */
  id: string;
  /** Legal or trading name of the company. */
  companyName: string;
  /** Official registration or incorporation number. */
  registrationNumber: string;
  /** Numeric risk score (e.g. 0–100). */
  riskScore: number;
  /** Derived risk classification. */
  riskLevel: RiskLevel;
  /** Current status in the review workflow. */
  status: CaseStatus;
  /** ISO 8601 date-time when the case was created. */
  createdAt: string;
  /** List of beneficial owners or related parties. */
  owners: Owner[];
}
