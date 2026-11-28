import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apps, getAppId } from "@/lib/launcher-apps";
import logoAsset from "@/assets/actes-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "تطبيقات أكتس | ACTES Apps" },
      { name: "description", content: "بوابة واحدة لجميع تطبيقات أكتس للطاقة الشمسية." },
      { property: "og:title", content: "تطبيقات أكتس | ACTES Apps" },
      { property: "og:description", content: "بوابة واحدة لجميع تطبيقات أكتس للطاقة الشمسية." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main dir="rtl" className="min-h-screen bg-background px-3 py-6 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-xl lg:max-w-5xl">
        <header className="mb-5 text-center">
          <img src={logoAsset.url} alt="أكتس لأنظمة الطاقة وحلولها — ACTES" width={507} height={221} className="mx-auto mb-3 h-auto w-52 max-w-full lg:w-60" fetchPriority="high" />
          <h1 className="text-2xl font-bold lg:text-3xl text-foreground">تطبيقات أكتس</h1>
          <p className="mt-0.5 text-xs text-muted-foreground">ACTES Apps — كل أدواتك في مكان واحد</p>
        </header>
        <div className="mb-6 border-b pb-3 lg:mb-8">
          <span className="text-xs text-muted-foreground">{apps.length} تطبيقات</span>
        </div>
        <ul aria-label="تطبيقات أكتس" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {apps.map((a) => (
            <li key={a.url}>
              <article className="launcher-app flex h-full flex-col text-center">
                <div className="flex flex-1 flex-col items-center p-2 lg:p-4">
                  <Button asChild variant="ghost" className="group h-auto w-full whitespace-normal p-0 hover:bg-transparent">
                    <Link to="/app/$appId" params={{ appId: getAppId(a) }} aria-label={a.name}>
                      <span className="launcher-icon block aspect-square w-full max-w-24 bg-card sm:max-w-28 lg:max-w-32">
                        <img src={a.iconImg} alt={`أيقونة ${a.name}`} width={512} height={512} loading="lazy" className="h-full w-full object-cover" />
                      </span>
                    </Link>
                  </Button>
                  <h2 className="mt-2 min-h-10 w-full text-sm leading-5 lg:mt-3 lg:text-base lg:leading-6 font-bold text-foreground">{a.name}</h2>
                  <p className="mt-0.5 mb-2 min-h-8 w-full break-words text-[10px] lg:text-xs leading-4 text-muted-foreground" dir="ltr">{a.en}</p>
                  <Button asChild variant="launch" size="sm" className="mt-auto h-8 w-auto min-w-0 gap-1 px-3 text-xs [&_svg]:size-3.5">
                    <Link to="/app/$appId" params={{ appId: getAppId(a) }} aria-label={`فتح التطبيق: ${a.name}`}>فتح التطبيق <ArrowUpRight aria-hidden="true" /></Link>
                  </Button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
