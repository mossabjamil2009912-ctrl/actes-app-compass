import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { apps, getAppById, getAppId, getAppLaunchTarget, getFreshAppUrl } from "@/lib/launcher-apps";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("opens every app, Customer Desk included, in the in-app viewer", () => {
    expect(apps).toHaveLength(5);
    for (const app of apps) {
      expect(getAppLaunchTarget(app)).toEqual({ external: false, appId: getAppId(app) });
    }
  });

  it("stamps every viewer URL with a fresh time and sw=off", () => {
    for (const app of apps) {
      const url = new URL(getFreshAppUrl(app.url, 111));
      expect(url.origin).toBe(new URL(app.url).origin);
      expect(url.searchParams.get("t")).toBe("111");
      expect(url.searchParams.get("sw")).toBe("off");
      expect(getFreshAppUrl(app.url, 222)).not.toBe(url.toString());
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
