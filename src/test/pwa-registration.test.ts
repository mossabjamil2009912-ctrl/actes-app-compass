import { afterEach, describe, expect, it, vi } from "vitest";

import { isLovablePreviewHost, registerAppServiceWorker } from "@/lib/pwa";

// The app must never install a worker on a Lovable preview: a preview that
// keeps a worker serving stale files is worse than no offline support at all.
describe("Service worker preview guard", () => {
  it("refuses every Lovable preview host shape", () => {
    expect(isLovablePreviewHost("id-preview--a2370e63-c492-4d7d-b142-d802d319260e.lovable.app")).toBe(true);
    expect(isLovablePreviewHost("preview-2--a2370e63.lovable.app")).toBe(true);
    expect(isLovablePreviewHost("project--a2370e63-c492-4d7d-b142-d802d319260e-dev.lovable.app")).toBe(true);
    expect(isLovablePreviewHost("lovableproject.com")).toBe(true);
    expect(isLovablePreviewHost("beta.lovable.dev")).toBe(true);
  });

  it("allows the published site and a custom domain", () => {
    expect(isLovablePreviewHost("actes-app-compass.lovable.app")).toBe(false);
    expect(isLovablePreviewHost("apps.actes.example")).toBe(false);
  });

  it("never registers, and evicts a stale app worker, in a refused context", async () => {
    const appWorker = {
      active: { scriptURL: "https://actes-app-compass.lovable.app/sw.js" },
      unregister: vi.fn(async () => true),
    };
    const messagingWorker = {
      active: { scriptURL: "https://actes-app-compass.lovable.app/firebase-messaging-sw.js" },
      unregister: vi.fn(async () => true),
    };
    const register = vi.fn();

    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: {
        register,
        getRegistrations: async () => [appWorker, messagingWorker],
      },
    });

    await registerAppServiceWorker();

    expect(register).not.toHaveBeenCalled();
    expect(appWorker.unregister).toHaveBeenCalled();
    // A messaging worker is a different integration and must be left alone.
    expect(messagingWorker.unregister).not.toHaveBeenCalled();
  });
});

afterEach(() => {
  delete (navigator as unknown as { serviceWorker?: unknown }).serviceWorker;
});
