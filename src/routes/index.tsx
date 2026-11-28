import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LayoutGrid, PanelsTopLeft, Search, X } from "lucide-react";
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
      <div className="mx-auto max-w-xl">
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
        <ul aria-label="تطبيقات أكتس" className={isGrid ? "grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-3" : "grid gap-3 sm:grid-cols-2"}>
          {visibleApps.map((a) => (
            <li key={a.url}>
              <Button asChild variant="ghost" className={isGrid
                ? "group flex h-full w-full flex-col justify-start gap-0 whitespace-normal rounded-lg p-0 text-center hover:bg-transparent motion-safe:transition-transform motion-safe:active:scale-95"
                : "group block h-full w-full overflow-hidden whitespace-normal rounded-xl border bg-card p-0 text-start font-normal shadow-sm hover:bg-card hover:border-primary motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"}>
              <a href={a.url} aria-label={a.name}>
                <span className={isGrid ? "block aspect-square w-full max-w-36 overflow-hidden rounded-xl border bg-card shadow-sm sm:max-w-40" : "block overflow-hidden border-b bg-muted"}>
                  <img src={a.img} alt={`الصفحة الرئيسية لـ ${a.name}`} width={960} height={600} loading="lazy" className={isGrid ? "h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" : "aspect-[16/10] w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.06]"} />
                </span>
                <span className={isGrid ? "mt-2.5 block w-full" : "flex items-start gap-2 px-3 py-2"}>
                  {!isGrid && <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-accent text-sm">{a.icon}</span>}
                  <span className="min-w-0">
                    <span className={isGrid ? "block min-h-10 text-sm leading-5 font-bold text-foreground" : "block text-sm font-bold text-card-foreground"}>{a.name}</span>
                    <span className="mt-0.5 block text-[11px] leading-4 font-medium text-muted-foreground" dir="ltr">{a.en}</span>
                    {!isGrid && <span className="mt-0.5 block text-xs leading-snug text-muted-foreground line-clamp-2">{a.desc}</span>}
                  </span>
                </span>
              </a>
              </Button>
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
