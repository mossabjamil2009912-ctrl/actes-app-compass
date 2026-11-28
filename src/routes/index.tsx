import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Cloud, LayoutGrid, PanelsTopLeft, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apps, categories, filterApps, type Category } from "@/lib/launcher-apps";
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
  const [view, setView] = useState<"grid" | "cards">("grid");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const isGrid = view === "grid";
  const visibleApps = filterApps(query, category);
  const hasFilters = query.trim().length > 0 || category !== "all";

  function resetFilters() {
    setQuery("");
    setCategory("all");
  }

  return (
    <main dir="rtl" className="min-h-screen bg-background px-3 py-6">
      <div className={isGrid ? "mx-auto max-w-xl" : "mx-auto max-w-3xl"}>
        <header className="mb-5 text-center">
          <img src={logoAsset.url} alt="أكتس لأنظمة الطاقة وحلولها — ACTES" width={507} height={221} className="mx-auto mb-3 h-auto w-52 max-w-full" fetchPriority="high" />
          <h1 className="text-2xl font-bold text-foreground">تطبيقات أكتس</h1>
          <p className="mt-0.5 text-xs text-muted-foreground">ACTES Apps — كل أدواتك في مكان واحد</p>
        </header>
        <div className="mb-4 space-y-3">
          <div className="relative">
            <Search aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input aria-label="البحث عن تطبيق" placeholder="ابحث عن تطبيق أو خدمة…" value={query} onChange={(event) => setQuery(event.target.value)} className="h-11 bg-card pr-10 pl-11" />
            {query && <Button variant="ghost" size="icon" aria-label="مسح البحث" title="مسح البحث" onClick={() => setQuery("")} className="absolute left-1 top-1/2 size-9 -translate-y-1/2"><X aria-hidden="true" /></Button>}
          </div>
          <div role="group" aria-label="تصنيف التطبيقات" className="flex flex-wrap gap-1.5">
            {categories.map((item) => <Button key={item.id} size="sm" variant={category === item.id ? "default" : "ghost"} aria-pressed={category === item.id} onClick={() => setCategory(item.id)} className="h-9 px-2.5 text-xs">{item.name}</Button>)}
          </div>
        </div>
        <div className="mb-6 flex items-center justify-between border-b pb-3">
          <span role="status" aria-live="polite" className="text-xs text-muted-foreground">{hasFilters ? `${visibleApps.length} من ${apps.length} تطبيقات` : `${apps.length} تطبيقات`}</span>
          <div className="flex gap-1" role="group" aria-label="طريقة العرض">
            <Button size="sm" variant={isGrid ? "default" : "ghost"} aria-pressed={isGrid} onClick={() => setView("grid")}>
              <LayoutGrid aria-hidden="true" /> الأيقونات
            </Button>
            <Button size="sm" variant={!isGrid ? "default" : "ghost"} aria-pressed={!isGrid} onClick={() => setView("cards")}>
              <PanelsTopLeft aria-hidden="true" /> البطاقات
            </Button>
          </div>
        </div>
        <ul aria-label="تطبيقات أكتس" className={isGrid ? "grid grid-cols-2 gap-3 sm:grid-cols-3" : "grid gap-4 sm:grid-cols-2"}>
          {visibleApps.map((a) => (
            <li key={a.url}>
              {isGrid ? <article className="launcher-app flex h-full flex-col text-center">
                <div className="launcher-app-header flex h-7 items-center justify-center gap-1 text-[10px] text-muted-foreground">
                  <Cloud aria-hidden="true" className="size-3" /> تطبيق سحابي
                </div>
                <div className="flex flex-1 flex-col items-center p-3">
                <Button asChild variant="ghost" className="group h-auto w-full whitespace-normal p-0 hover:bg-transparent">
                <a href={a.url} aria-label={a.name}>
                <span className="launcher-icon block aspect-square w-full max-w-28 bg-card sm:max-w-32">
                  <img src={a.iconImg} alt={`أيقونة ${a.name}`} width={512} height={512} loading="lazy" className="h-full w-full object-cover" />
                </span>
              </a>
                </Button>
                <h2 className="mt-3 min-h-10 w-full text-sm leading-5 font-bold text-foreground">{a.name}</h2>
                <p className="mt-1 mb-3 min-h-8 w-full break-words text-[10px] leading-4 text-muted-foreground" dir="ltr">{a.en}</p>
                <Button asChild variant="launch" size="sm" className="mt-auto h-10 w-full gap-1.5 px-2">
                  <a href={a.url} aria-label={`فتح التطبيق: ${a.name}`}>فتح التطبيق <ArrowUpRight aria-hidden="true" /></a>
                </Button>
                </div>
              </article> : <article className="launcher-app flex h-full flex-col text-card-foreground">
                <div className="launcher-app-header flex h-8 items-center gap-1.5 px-4 text-[11px] text-muted-foreground">
                  <Cloud aria-hidden="true" className="size-3.5" /> تطبيق سحابي
                </div>
                <div className="flex items-start gap-3 p-4">
                  <img src={a.iconImg} alt={`أيقونة ${a.name}`} width={512} height={512} loading="lazy" className="launcher-icon size-16 shrink-0 object-cover" />
                  <div className="min-w-0 flex-1">
                    <h2 className="text-sm font-bold leading-6">{a.name}</h2>
                    <p dir="ltr" className="mt-0.5 break-words text-start text-[11px] font-medium leading-4 text-muted-foreground">{a.en}</p>
                    <p className="mt-1 text-[11px] leading-5 text-muted-foreground">{categories.find((item) => item.id === a.category)?.name}</p>
                  </div>
                </div>
                <div className="px-4 pb-4">
                  <Button asChild variant="launch" className="h-11 w-full justify-between px-4">
                    <a href={a.url} aria-label={`فتح التطبيق: ${a.name}`}>فتح التطبيق <ArrowUpRight aria-hidden="true" /></a>
                  </Button>
                </div>
                <div className="border-y bg-muted">
                  <img src={a.img} alt={`الصفحة الرئيسية لـ ${a.name}`} width={960} height={600} loading="lazy" className="aspect-[16/10] w-full object-contain" />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-4">
                  <p className="text-xs leading-6 text-muted-foreground">{a.desc}</p>
                </div>
              </article>}
            </li>
          ))}
        </ul>
        {visibleApps.length === 0 && <div className="py-12 text-center">
          <Search aria-hidden="true" className="mx-auto mb-3 size-8 text-muted-foreground" />
          <p className="mb-4 text-sm text-muted-foreground">لا توجد تطبيقات مطابقة</p>
          <Button variant="outline" onClick={resetFilters}>عرض جميع التطبيقات</Button>
        </div>}
      </div>
    </main>
  );
}
