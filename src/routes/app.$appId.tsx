import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, RotateCw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { getAppById, getFreshAppUrl } from "@/lib/launcher-apps";
import logoAsset from "@/assets/actes-logo.png.asset.json";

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

function AppViewer() {
  const { appId } = Route.useParams();
  const app = getAppById(appId);
  const [revision, setRevision] = useState(0);
  const [stamp, setStamp] = useState<number | null>(null);
  useEffect(() => { setStamp(Date.now()); }, [appId, revision]);
  const src = app && stamp !== null ? getFreshAppUrl(app.url, stamp) : null;

  return (
    <main dir="rtl" className="flex h-dvh flex-col overflow-hidden bg-background text-foreground">
      <header className="flex shrink-0 items-center gap-2 border-b bg-card px-3 py-2 sm:gap-3 sm:px-5">
        <Button asChild variant="launch" size="sm" className="h-8 shrink-0 gap-1 px-3 text-xs">
          <Link to="/" aria-label="رجوع إلى تطبيقات أكتس"><ArrowRight aria-hidden="true" />رجوع</Link>
        </Button>
        <img src={logoAsset.url} alt="أكتس" width={507} height={221} className="hidden h-auto w-16 shrink-0 sm:block" />
        <h1 className="min-w-0 flex-1 text-sm font-bold leading-5">{app?.name ?? "التطبيق غير موجود"}</h1>
        {app && <div className="flex shrink-0 gap-1">
          <Button variant="ghost" size="icon" className="size-8" title="تحديث التطبيق" aria-label="تحديث التطبيق" onClick={() => setRevision((value) => value + 1)}>
            <RotateCw aria-hidden="true" />
          </Button>
          <Button asChild variant="ghost" size="icon" className="size-8">
            <a href={src ?? app.url} target="_blank" rel="noopener noreferrer" title="فتح في نافذة مستقلة" aria-label="فتح في نافذة مستقلة"><ExternalLink aria-hidden="true" /></a>
          </Button>
        </div>}
      </header>
      {app ? (!src ? <div className="flex-1" /> : app.portrait ? <PortraitFrame key={stamp} frameKey={stamp} appId={appId} url={src} title={app.name} /> :
        <iframe key={stamp} src={src} title={app.name} className="min-h-0 w-full flex-1 border-0 bg-background" allow="clipboard-read; clipboard-write; fullscreen" allowFullScreen />) :
        <div className="flex flex-1 items-center justify-center"><p>التطبيق غير موجود</p></div>}
    </main>
  );
}
function PortraitFrame({ frameKey, appId, url, title }: { frameKey: number | null; appId: string; url: string; title: string }) {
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
    <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-muted p-3">
      <div ref={boxRef} data-testid="portrait-window" className="flex max-h-full max-w-full flex-col overflow-hidden rounded-xl border bg-card shadow-lg" style={{ width: 430, height: "100%", minWidth: 280, minHeight: 360, resize: "both" }}>
        <iframe key={frameKey} src={url} title={title} className="min-h-0 w-full flex-1 border-0 bg-background" allow="clipboard-read; clipboard-write; fullscreen" allowFullScreen />
        <div className="h-4 shrink-0 border-t bg-card" aria-hidden="true" />
      </div>
    </div>
  );
}
