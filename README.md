# Compliance Due Diligence (CDD) Dashboard — PRD

**Product:** CDD Dashboard for AML Analysts  
**Version:** 1.0 (MVP)  
**Status:** Draft

---

## Problem Statement

AML analysts spend most of their time in manual Excel checks: copying data across sheets, chasing missing documents, and rebuilding ownership structures by hand. This leads to slow case clearance, inconsistent risk views, and high error risk. Analysts need a Single Source of Truth (SSOT) to see case status, risk, UBOs, and document completeness—without leaving their workflow or maintaining fragile spreadsheets.

---

## User Persona: Anna, the Compliance Analyst

**Anna** is a mid-level AML analyst at a regulated financial institution. She handles 15–25 CDD cases per week. She is comfortable with compliance concepts and basic tools but not a developer. Her goals: clear cases faster, avoid rework from missed documents or wrong UBO links, and have audit-ready evidence. Her pain: switching between Excel, email, and legacy systems to piece together one case view.

---

## Core Features (MVP)

| Feature | Description |
|--------|-------------|
| **Case List** | Filterable, sortable list of open CDD cases with status (e.g. In Progress, Pending Docs, Ready for Review). |
| **Risk Scoring** | Per-case risk score (e.g. Low / Medium / High) with clear indication of what drives the rating. |
| **Ownership Tree (UBO)** | Visual or structured view of Ultimate Beneficial Owners and ownership percentages for the entity under review. |
| **Document Checklist** | Checklist of required CDD documents (e.g. ID, proof of address, corporate docs) with status (Received / Pending / N/A). |

---

## Technical Constraints

- **Frontend:** React + TypeScript.
- **Styling:** Tailwind CSS.
- **Data:** Local mock data only (no backend or live APIs for MVP).
- **Delivery:** Single-page application suitable for internal deployment.
- **Code Quality:** Strict TypeScript configuration (no 'any' types) to ensure maintainability.
---

## Success Metrics

- **Primary:** **Time to clear a case** — reduction in average time from case assignment to “cleared” or “escalated” vs. current Excel-based process (baseline to be established).
- **Secondary:** Fewer follow-up requests per case (proxy for completeness of first-time review).

---

## Out of Scope (MVP)

- Real KYC/AML system integrations, user authentication, or persistent database.
- Full audit trail or regulatory reporting exports (can be added in a later phase).

---

## Data Privacy & Security

- **Client Data:** All PII (Personally Identifiable Information) in this MVP will be synthetic (mock data) to ensure GDPR compliance during the demo.
