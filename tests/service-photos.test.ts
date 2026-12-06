import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { servicePhotos } from "@/data/service-photos";
import { services } from "@/data/services";

const ASSET_DIR = path.join(process.cwd(), "src/assets/services");
// Licences that allow commercial use on a website with attribution.
const ALLOWED_LICENCES = new Set([
  "CC BY 2.0",
  "CC BY 3.0",
  "CC BY 4.0",
  "CC BY-SA 2.0",
  "CC BY-SA 3.0",
  "CC BY-SA 4.0",
  "CC0",
  "Public domain",
]);

// Services that intentionally have no photo yet. The app needs a real
// screenshot/photo from AgroBridge: a stock phone photo would not show the
// AgroBridge App and a mock-up would be fake. Remove once supplied.
const PHOTO_PENDING = new Set(["digital-platform"]);

describe("service photography", () => {
  it("gives every service a real, credited photo (except documented pending ones)", () => {
    for (const service of services) {
      if (PHOTO_PENDING.has(service.slug)) continue;
      expect(servicePhotos[service.slug], service.slug).toBeDefined();
    }
  });

  it("has bilingual alt text and complete, permissive attribution", () => {
    for (const [slug, photo] of Object.entries(servicePhotos)) {
      expect(photo, slug).toBeDefined();
      expect(photo!.altBn.trim().length, slug).toBeGreaterThan(10);
      expect(photo!.altEn.trim().length, slug).toBeGreaterThan(10);
      expect(photo!.altBn, slug).toBe(photo!.altBn.normalize("NFC"));
      const { author, license, licenseUrl, sourceUrl } = photo!.credit;
      expect(author.trim().length, slug).toBeGreaterThan(0);
      expect(ALLOWED_LICENCES.has(license), `${slug}: ${license}`).toBe(true);
      expect(sourceUrl, slug).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      if (license.startsWith("CC BY")) {
        expect(licenseUrl, slug).toMatch(/^https:\/\/creativecommons\.org\/licenses\//);
      }
    }
  });

  it("only self-hosts optimised files with no embedded EXIF/GPS metadata", () => {
    const files = readdirSync(ASSET_DIR).filter((f) => f.endsWith(".jpg"));
    expect(files.length).toBe(Object.keys(servicePhotos).length);
    for (const file of files) {
      const bytes = readFileSync(path.join(ASSET_DIR, file));
      expect(bytes.length, file).toBeLessThan(700 * 1024);
      // An APP1 "Exif\0\0" segment would carry camera/GPS data.
      expect(bytes.includes(Buffer.from("Exif\0\0", "latin1")), file).toBe(false);
    }
  });
});
