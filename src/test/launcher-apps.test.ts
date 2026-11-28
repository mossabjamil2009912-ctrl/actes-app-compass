import { describe, expect, it } from "vitest";
import { filterApps } from "@/lib/launcher-apps";

describe("launcher search and categories", () => {
  it("returns all five apps without filters", () => {
    expect(filterApps("", "all")).toHaveLength(5);
  });
  it("finds Office Tools by PDF function", () => {
    expect(filterApps("pdf", "all").map((app) => app.en)).toEqual(["ACTES Office Tools"]);
  });
  it("finds Customer Desk by WhatsApp function", () => {
    expect(filterApps("واتساب", "all").map((app) => app.en)).toEqual(["ACTES Customer Desk"]);
  });
  it("matches English names without case sensitivity", () => {
    expect(filterApps(" SOLAR connect ", "all").map((app) => app.en)).toEqual(["ACTES Solar Connect"]);
  });
  it("matches Arabic names with or without hamza", () => {
    expect(filterApps("ادارة", "all").map((app) => app.en)).toEqual(["ACTES Customer Desk"]);
  });
  it("groups customer and sales apps", () => {
    expect(filterApps("", "customers").map((app) => app.en)).toEqual(["ACTES Solar Connect", "ACTES Customer Desk"]);
  });
  it("groups tools and documents apps", () => {
    expect(filterApps("", "tools").map((app) => app.en)).toEqual(["ACTES Office Tools"]);
  });
  it("groups engineering and product apps", () => {
    expect(filterApps("", "engineering").map((app) => app.en)).toEqual(["ACTES Customer Portal", "ACTES Product Catalog"]);
  });
  it("applies search and category together", () => {
    expect(filterApps("PDF", "customers")).toEqual([]);
  });
  it("returns no apps for an unmatched query", () => {
    expect(filterApps("غيرموجود", "all")).toEqual([]);
  });
});