import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, RotateCw } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getAppById } from "@/lib/launcher-apps";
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
            <a href={app.url} target="_blank" rel="noopener noreferrer" title="فتح في نافذة مستقلة" aria-label="فتح في نافذة مستقلة"><ExternalLink aria-hidden="true" /></a>
          </Button>
        </div>}
      </header>
      {app ? <iframe key={`${appId}-${revision}`} src={app.url} title={app.name} className="min-h-0 w-full flex-1 border-0 bg-background" allow="clipboard-read; clipboard-write; fullscreen" allowFullScreen /> :
        <div className="flex flex-1 items-center justify-center"><p>التطبيق غير موجود</p></div>}
    </main>
  );
}