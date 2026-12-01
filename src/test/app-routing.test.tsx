import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { apps, getAppById, getAppId, getAppLaunchTarget } from "@/lib/launcher-apps";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("opens Customer Desk directly in a new window", () => {
    const app = apps.find((entry) => entry.en === "ACTES Customer Desk");
    if (!app) throw new Error("Customer Desk is missing");
    expect(getAppLaunchTarget(app)).toEqual({
      external: true,
      href: "https://conversation-compass-customer-trails.lovable.app",
      target: "_blank",
      rel: "noopener noreferrer",
    });
  });

  it("keeps the other four apps in the viewer", () => {
    const remainingApps = apps.filter((app) => app.en !== "ACTES Customer Desk");
    expect(remainingApps).toHaveLength(4);
    for (const app of remainingApps) {
      expect(getAppLaunchTarget(app)).toEqual({ external: false, appId: getAppId(app) });
    }
  });

  it("preserves viewer routes with the original destinations", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const app of apps) {
      const id = getAppId(app);
      expect(router.matchRoutes(`/app/${id}`).at(-1)?.routeId).toBe("/app/$appId");
      expect(getAppById(id)?.url).toBe(app.url);
    }
    expect(getAppById("unknown-app")).toBeUndefined();
  });
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
