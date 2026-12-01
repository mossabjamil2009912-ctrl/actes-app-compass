import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, RotateCw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getAppById, getFreshAppUrl } from "@/lib/launcher-apps";

export const Route = createFileRoute("/app/$appId")({
  head: ({ params }) => {
    const app = getAppById(params.appId);
    const title = `${app?.name ?? "التطبيق غير موجود"} | تطبيقات أكتس`;
    const description = `تطبيقات أكتس — ${app?.name ?? "العودة إلى قائمة التطبيقات"}.`;
    return { meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ] };
  },
  component: AppViewer,
});

const FRAME_ALLOW = "clipboard-read; clipboard-write; geolocation; fullscreen; storage-access; web-share";
const floatingButton = "flex size-10 items-center justify-center rounded-full bg-primary/85 text-primary-foreground shadow-lg backdrop-blur-sm transition active:scale-95 hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function AppViewer() {
  const { appId } = Route.useParams();
  const app = getAppById(appId);
  // Set on the client only, so server and browser render the same markup.
  const [refreshKey, setRefreshKey] = useState<number | null>(null);
  useEffect(() => { setRefreshKey(Date.now()); }, [appId]);
  const src = app && refreshKey !== null ? getFreshAppUrl(app.url, refreshKey) : null;

  return (
    <main dir="rtl" className="relative h-dvh w-full overflow-hidden bg-background text-foreground">
      <h1 className="sr-only">{app?.name ?? "التطبيق غير موجود"}</h1>
      {app ? (src && refreshKey !== null && (app.portrait
        ? <PortraitFrame key={refreshKey} appId={appId} url={src} title={app.name} />
        : <iframe key={refreshKey} src={src} title={app.name} className="block h-full w-full border-0" allow={FRAME_ALLOW} allowFullScreen />))
        : <div className="flex h-full items-center justify-center"><p>التطبيق غير موجود</p></div>}
      <div className="pointer-events-none fixed bottom-4 right-3 z-50 flex flex-col gap-2">
        <Link to="/" aria-label="رجوع إلى تطبيقات أكتس" title="رجوع" className={`pointer-events-auto ${floatingButton}`}>
          <ArrowRight className="size-5" aria-hidden="true" />
        </Link>
        {app && (
          <button type="button" aria-label="تحديث التطبيق" title="تحديث" className={`pointer-events-auto ${floatingButton}`} onClick={() => setRefreshKey(Date.now())}>
            <RotateCw className="size-5" aria-hidden="true" />
          </button>
        )}
      </div>
    </main>
  );
}

function PortraitFrame({ appId, url, title }: { appId: string; url: string; title: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const key = `actes-window-size-${appId}`;
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? "null") as { w?: number; h?: number } | null;
      if (saved?.w && saved.h) { box.style.width = `${saved.w}px`; box.style.height = `${saved.h}px`; }
    } catch { /* ignore bad saved size */ }
    let ready = false;
    const observer = new ResizeObserver(() => {
      if (!ready) { ready = true; return; }
      localStorage.setItem(key, JSON.stringify({ w: Math.round(box.offsetWidth), h: Math.round(box.offsetHeight) }));
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, [appId]);

  return (
    <div className="flex h-full w-full items-center justify-center overflow-auto bg-muted">
      <div ref={boxRef} data-testid="portrait-window" className="flex max-h-full max-w-full flex-col overflow-hidden bg-card shadow-lg" style={{ width: 430, height: "100%", minWidth: 280, minHeight: 360, resize: "both" }}>
        <iframe src={url} title={title} className="min-h-0 w-full flex-1 border-0 bg-background" allow={FRAME_ALLOW} allowFullScreen />
        <div className="h-3 shrink-0 border-t bg-card" aria-hidden="true" />
      </div>
    </div>
  );
}
