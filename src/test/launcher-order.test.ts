import { describe, expect, it } from "vitest";

import { apps } from "@/lib/launcher-apps";

describe("Launcher app order", () => {
  it("puts Customer Desk and Product Catalog first and Solar Connect last", () => {
    const names = apps.map((app) => app.name);

    expect(names).toEqual([
      "إدارة محادثات العملاء",
      "الكتالوجات ودليل المنتجات",
      "أدوات مكتب أكتس",
      "شاشة أكتس",
      "بوابة المهندسين والعملاء",
    ]);
    expect(names.at(-1)).toBe("بوابة المهندسين والعملاء");
  });
});
