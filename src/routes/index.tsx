import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { apps, getAppLaunchTarget } from "@/lib/launcher-apps";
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
    <main dir="rtl" className="min-h-screen bg-background px-3 py-3 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-xl lg:max-w-5xl">
        <header className="mb-3 text-center lg:mb-2">
          <img src={logoAsset.url} alt="أكتس لأنظمة الطاقة وحلولها — ACTES" width={507} height={221} className="mx-auto mb-1 h-auto w-28 max-w-full lg:w-60" fetchPriority="high" />
          <h1 className="text-lg font-bold lg:text-3xl text-foreground">تطبيقات أكتس</h1>
          <p className="mt-1 text-xs text-muted-foreground lg:mt-0 lg:text-[10px]">ACTES Apps — كل أدواتك في مكان واحد</p>
        </header>
        <div className="mb-3 border-b pb-2 lg:mb-8 lg:pb-3">
          <span className="text-xs text-muted-foreground lg:text-[10px]">{apps.length} تطبيقات</span>
        </div>
        <ul aria-label="تطبيقات أكتس" className="grid grid-cols-1 gap-2 lg:grid-cols-5 lg:gap-4">
          {apps.map((a) => (
            <li key={a.url}>
              <article className="launcher-app flex h-full flex-col text-center">
                <div className="flex flex-1 items-center gap-3 p-2 lg:flex-col lg:gap-0 lg:p-4">
                  <Button asChild variant="ghost" className="group h-auto w-16 shrink-0 whitespace-normal p-0 hover:bg-transparent lg:w-full">
                    <AppLaunchLink app={a} label={a.name}>
                      <span className="launcher-icon block aspect-square w-full bg-card lg:max-w-32">
                        <img src={a.iconImg} alt={`أيقونة ${a.name}`} width={512} height={512} loading="lazy" className="h-full w-full object-cover" />
                      </span>
                    </AppLaunchLink>
                  </Button>
                  <div className="min-w-0 flex-1 text-right lg:w-full lg:flex-none lg:text-center">
                    <h2 className="text-sm leading-5 font-bold text-foreground lg:mt-3 lg:min-h-10 lg:text-base lg:leading-6">{a.name}</h2>
                    <p className="mt-1 break-words text-[10px] leading-4 text-muted-foreground lg:mt-0 lg:mb-2 lg:min-h-3.5 lg:text-xs" dir="ltr">{a.en}</p>
                  </div>
                  <Button asChild variant="launch" size="sm" className="h-9 shrink-0 gap-1 px-2.5 text-xs [&_svg]:size-3.5 lg:mt-auto lg:h-8 lg:px-3">
                    <AppLaunchLink app={a} label={`فتح التطبيق: ${a.name}`}><span className="lg:hidden">فتح</span><span className="hidden lg:inline">فتح التطبيق</span> <ArrowUpRight aria-hidden="true" /></AppLaunchLink>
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

function AppLaunchLink({ app, label, children, ...props }: { app: (typeof apps)[number]; label: string; children: ReactNode }) {
  const destination = getAppLaunchTarget(app);
  if (destination.external) {
    return <a {...props} href={destination.href} target={destination.target} rel={destination.rel} aria-label={label}>{children}</a>;
  }
  return <Link {...props} to="/app/$appId" params={{ appId: destination.appId }} aria-label={label}>{children}</Link>;
}
