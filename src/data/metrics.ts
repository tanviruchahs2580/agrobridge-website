import { services } from "./services";

export interface SnapshotMetrics {
  registeredFarmers: number;
  serviceCentres: number;
  operatingArea: { bn: string; en: string };
  digitalPlatform: { bn: string; en: string };
  serviceCategories: number;
  monthlyActiveFarmers: number | null;
  transactingFarmers: number | null;
  repeatFarmerRate: number | null;
  revenueBdt: number | null;
  grossProfitBdt: number | null;
  ordersFulfilled: number | null;
  droneOperations: number | null;
  lastUpdated: string;
}

/**
 * Verified operating snapshot (blueprint §1, 2026-12-05).
 * Null means "not yet measured/reported" — the UI renders "Not reported"
 * and never substitutes an estimate. Registered ≠ active/transacting.
 * Revenue (GMV) ≠ gross profit; both stay null until Finance reports them.
 */
export const snapshotMetrics: SnapshotMetrics = {
  registeredFarmers: 100,
  serviceCentres: 2,
  operatingArea: { bn: "পুঠিয়া-কেন্দ্রিক", en: "Puthia-focused" },
  digitalPlatform: { bn: "AgroBridge App", en: "AgroBridge App" },
  // Derived from the canonical service records (audit P0-06) — never hardcoded.
  serviceCategories: services.length,
  monthlyActiveFarmers: null,
  transactingFarmers: null,
  repeatFarmerRate: null,
  revenueBdt: null,
  grossProfitBdt: null,
  ordersFulfilled: null,
  droneOperations: null,
  lastUpdated: "2026-12-05",
};
