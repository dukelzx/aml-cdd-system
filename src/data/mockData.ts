import type { Case } from "../Types";

export const mockCases: Case[] = [
  {
    id: "case-001",
    companyName: "Solaris AI GmbH",
    registrationNumber: "HRB 234567 B",
    riskScore: 28,
    riskLevel: "Low",
    status: "Completed",
    createdAt: "2025-01-15T09:30:00.000Z",
    owners: [
      { id: "own-001a", name: "Erik Müller", ownershipPercentage: 65, isPep: false },
      { id: "own-001b", name: "Anna Schmidt", ownershipPercentage: 35, isPep: false },
    ],
  },
  {
    id: "case-002",
    companyName: "NorthSea Logistics BV",
    registrationNumber: "KVK 87654321",
    riskScore: 62,
    riskLevel: "Medium",
    status: "In Review",
    createdAt: "2025-01-28T14:00:00.000Z",
    owners: [
      { id: "own-002a", name: "Jan de Vries", ownershipPercentage: 100, isPep: false },
    ],
  },
  {
    id: "case-003",
    companyName: "Nordic FinTech Solutions AB",
    registrationNumber: "559123-4567",
    riskScore: 85,
    riskLevel: "High",
    status: "Pending Documents",
    createdAt: "2025-02-01T11:20:00.000Z",
    owners: [
      { id: "own-003a", name: "Lars Andersson", ownershipPercentage: 45, isPep: true },
      { id: "own-003b", name: "Maria Lindqvist", ownershipPercentage: 40, isPep: false },
      { id: "own-003c", name: "Oscar Bergström", ownershipPercentage: 15, isPep: false },
    ],
  },
  {
    id: "case-004",
    companyName: "Alpine Data Systems SA",
    registrationNumber: "CHE-123.456.789",
    riskScore: 18,
    riskLevel: "Low",
    status: "New",
    createdAt: "2025-02-04T08:45:00.000Z",
    owners: [
      { id: "own-004a", name: "Pierre Dubois", ownershipPercentage: 50, isPep: false },
      { id: "own-004b", name: "Sophie Martin", ownershipPercentage: 50, isPep: false },
    ],
  },
  {
    id: "case-005",
    companyName: "Iberian Cloud Services SL",
    registrationNumber: "B-98765432",
    riskScore: 71,
    riskLevel: "High",
    status: "Rejected",
    createdAt: "2025-01-20T16:30:00.000Z",
    owners: [
      { id: "own-005a", name: "Carlos Rodríguez", ownershipPercentage: 80, isPep: false },
      { id: "own-005b", name: "Elena García", ownershipPercentage: 20, isPep: false },
    ],
  },
];
