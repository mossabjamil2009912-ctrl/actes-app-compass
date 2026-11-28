import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

it("associates the launcher with the uploaded Android package and signing certificate", () => {
  const links: unknown = JSON.parse(
    readFileSync("public/.well-known/assetlinks.json", "utf8"),
  );
  expect(links).toEqual([
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: {
        namespace: "android_app",
        package_name: "app.lovable.actes_app_compass.twa",
        sha256_cert_fingerprints: [
          "97:1D:C5:A6:BB:C8:89:38:5F:5C:51:F6:2B:32:A0:9A:B8:CC:E2:7B:EE:CB:9B:34:3D:F8:5A:07:E4:79:0A:60",
        ],
      },
    },
  ]);
});