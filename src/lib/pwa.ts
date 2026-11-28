// Single registration wrapper for the app-shell service worker.
//
// This module is the ONLY place that registers the worker. It refuses to
// register in dev, inside iframes, and on every Lovable preview host so a
// preview can never serve a stale cache, and it unregisters a worker that is
// already there in those contexts.

const PREVIEW_LABEL = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/;
const DEV_HOST_LABEL = /^project--[a-z0-9-]+-dev$/;

const ASSET_HOSTS = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"];

export function isLovablePreviewHost(hostname: string): boolean {
  const firstLabel = hostname.split(".")[0] ?? "";

  if (ASSET_HOSTS.some((suffix) => hostname.endsWith(suffix))) {
    if (PREVIEW_LABEL.test(firstLabel)) return true;
    if (DEV_HOST_LABEL.test(firstLabel)) return true;
  }

  if (hostname === "lovableproject.com" || hostname.endsWith(".lovableproject.com")) return true;
  if (hostname === "lovableproject-dev.com" || hostname.endsWith(".lovableproject-dev.com")) return true;
  if (hostname === "beta.lovable.dev" || hostname.endsWith(".beta.lovable.dev")) return true;

  return false;
}

function shouldRefuseRegistration(): boolean {
  // Built previews can report PROD === true, so the hostname checks stay on.
  if (!import.meta.env.PROD) return true;
  if (window.self !== window.top) return true;
  if (isLovablePreviewHost(window.location.hostname.toLowerCase())) return true;
  if (new URLSearchParams(window.location.search).get("sw") === "off") return true;

  return false;
}

function targetsAppWorker(registration: ServiceWorkerRegistration): boolean {
  const scripts = [registration.active, registration.installing, registration.waiting];
  return scripts.some((worker) => worker != null && worker.scriptURL.endsWith("/sw.js"));
}

async function unregisterAppWorker(): Promise<void> {
  if (!("serviceWorker" in navigator)) return;
  const registrations = await navigator.serviceWorker.getRegistrations();
  await Promise.allSettled(
    registrations.filter(targetsAppWorker).map((registration) => registration.unregister()),
  );
}

// The worker only caches pages opened after it took control, so the page the
// user is on right now is added to the worker's own runtime cache.
async function cacheCurrentPage(registration: ServiceWorkerRegistration): Promise<void> {
  try {
    const cache = await caches.open(`workbox-runtime-${registration.scope}`);
    const pathname = window.location.pathname;
    const cached = await cache.match(pathname);
    if (!cached) await cache.add(pathname);
  } catch {
    // Offline caching is a bonus: a failure here must never break the page.
  }
}

export async function registerAppServiceWorker(): Promise<void> {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

  if (shouldRefuseRegistration()) {
    await unregisterAppWorker();
    return;
  }

  try {
    const registration = await navigator.serviceWorker.register("/sw.js", { scope: "/" });
    await cacheCurrentPage(registration);
  } catch {
    // Registration failures (offline, blocked storage) leave the app on the network.
  }
}
