import { describe, expect, it } from "vitest";
import { centres } from "@/data/centres";
import { snapshotMetrics } from "@/data/metrics";
import { services } from "@/data/services";
import { images, verifiedImageIds } from "@/data/images";

const FORBIDDEN_KEYS = ["price", "stock", "quantity", "yield", "discount"];

function scanKeys(value: unknown, found: string[] = []): string[] {
  if (Array.isArray(value)) {
    value.forEach((item) => scanKeys(item, found));
  } else if (value !== null && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      found.push(k.toLowerCase());
      scanKeys(v, found);
    }
  }
  return found;
}

describe("content data honesty", () => {
  it("lists exactly the two verified centres", () => {
    expect(centres.map((c) => c.id)).toEqual(["mollapara", "taherpur"]);
  });

  it("does not assert an upazila for Taherpur (records conflict)", () => {
    const taherpur = centres.find((c) => c.id === "taherpur")!;
    expect(taherpur.upazila).toBeNull();
    expect(taherpur.verificationStatus).toBe("pending");
    const mollapara = centres.find((c) => c.id === "mollapara")!;
    expect(mollapara.upazila?.en).toBe("Puthia");
  });

  it("derives the category count from canonical service records (P0-06)", () => {
    expect(snapshotMetrics.serviceCategories).toBe(services.length);
  });

  it("gates regulated/approval-dependent services to limited availability (P0-07)", () => {
    expect(services.find((s) => s.slug === "pesticides")?.status).toBe("limited");
    expect(services.find((s) => s.slug === "drone-services")?.status).toBe("limited");
  });

  it("reports only the verified snapshot; unreported metrics stay null", () => {
    expect(snapshotMetrics.registeredFarmers).toBe(100);
    expect(snapshotMetrics.serviceCentres).toBe(2);
    expect(snapshotMetrics.revenueBdt).toBeNull();
    expect(snapshotMetrics.monthlyActiveFarmers).toBeNull();
    expect(snapshotMetrics.transactingFarmers).toBeNull();
    expect(snapshotMetrics.repeatFarmerRate).toBeNull();
    expect(snapshotMetrics.grossProfitBdt).toBeNull();
    expect(snapshotMetrics.lastUpdated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("contains no price, stock, or yield claims anywhere in the data layer", () => {
    const keys = scanKeys({ centres, services, snapshotMetrics });
    for (const forbidden of FORBIDDEN_KEYS) {
      expect(keys).not.toContain(forbidden);
    }
  });

  it("uses only HEAD-verified Unsplash image IDs with bilingual alt text", () => {
    for (const image of Object.values(images)) {
      const match = image.src.match(/images\.unsplash\.com\/(photo-[\w-]+)/);
      expect(match, image.src).not.toBeNull();
      expect(verifiedImageIds.has(match![1]!)).toBe(true);
      expect(image.altBn.trim().length).toBeGreaterThan(0);
      expect(image.altEn.trim().length).toBeGreaterThan(0);
    }
  });

  it("gives every service bilingual copy and a valid status", () => {
    const slugs = new Set<string>();
    for (const service of services) {
      expect(slugs.has(service.slug)).toBe(false);
      slugs.add(service.slug);
      expect(service.titleBn.trim().length).toBeGreaterThan(0);
      expect(service.titleEn.trim().length).toBeGreaterThan(0);
      expect(service.summaryBn.trim().length).toBeGreaterThan(0);
      expect(service.summaryEn.trim().length).toBeGreaterThan(0);
      expect(service.detailsBn.length).toBeGreaterThan(0);
      expect(service.detailsEn.length).toBeGreaterThan(0);
      expect(["available", "limited", "pilot", "coming-soon", "unavailable"]).toContain(
        service.status,
      );
    }
  });
});
