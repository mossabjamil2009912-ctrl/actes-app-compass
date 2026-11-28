// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    plugins: [
      // Offline support for the published app only. Registration is refused in
      // dev, in iframes and on Lovable preview hosts by src/lib/pwa.ts, which
      // is the single registrar; injectRegister stays null so the plugin never
      // injects a second registration.
      VitePWA({
        strategies: "generateSW",
        registerType: "autoUpdate",
        filename: "sw.js",
        // Browser files land in dist/client; the default outDir would put
        // "client/" into the precache URLs and the worker would never install.
        outDir: "dist/client",
        injectRegister: null,
        devOptions: { enabled: false },
        // The app ships its own manifest at public/manifest.webmanifest.
        manifest: false,
        workbox: {
          // No index.html fallback: TanStack Start has no index.html to serve.
          navigateFallback: null,
          globPatterns: ["**/*.{js,css,html,png,webp,svg,woff2,webmanifest}"],
          // Unused launcher screenshots stay out of the offline cache.
          globIgnores: ["app-*.webp"],
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          runtimeCaching: [
            {
              // HTML navigations: always try the network first, and never
              // touch the OAuth callback route.
              urlPattern: ({ url, request, sameOrigin }) =>
                sameOrigin && request.mode === "navigate" && !url.pathname.startsWith("/~oauth"),
              handler: "NetworkFirst",
              method: "GET",
            },
            {
              // Same-origin hashed build assets and app icons are immutable.
              urlPattern: ({ url, sameOrigin }) =>
                sameOrigin &&
                /^\/(assets|__l5e)\/.+\.(?:js|css|png|jpe?g|webp|svg|woff2?)$/.test(url.pathname),
              handler: "CacheFirst",
              method: "GET",
            },
          ],
        },
      }),
    ],
  },
});
