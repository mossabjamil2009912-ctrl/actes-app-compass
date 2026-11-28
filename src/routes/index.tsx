import { createFileRoute } from "@tanstack/react-router";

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

const apps = [
  { icon: "🤝", name: "بوابة المهندسين والعملاء", en: "ACTES Solar Connect", url: "https://sunwise-engineer-networku.lovable.app", img: "/app-sunwise-engineer-networku.webp", desc: "ربط العملاء بالمهندسين، تسجيل المهندسين واعتمادهم، واستقبال الطلبات وعروض الأسعار." },
  { icon: "📄", name: "أدوات مكتب أكتس", en: "ACTES Office Tools", url: "https://spark-paper-docs.lovable.app", img: "/app-spark-paper-docs.webp", desc: "تعديل ودمج وترجمة ملفات PDF وExcel، وضغط الملفات والصور والفيديو." },
  { icon: "☀️", name: "شاشة أكتس", en: "ACTES Customer Portal", url: "https://swift-app-downloads-hub.lovable.app", img: "/app-swift-app-downloads-hub.webp", desc: "المنتجات والحلول، الدراسات الهندسية، المخططات الكهربائية، الجدوى الاقتصادية والتقارير." },
  { icon: "📚", name: "الكتالوجات ودليل المنتجات", en: "ACTES Product Catalog", url: "https://catalog-project-compass.lovable.app", img: "/app-catalog-project-compass.webp", desc: "كتالوجات ومواصفات المنتجات مع مساعد ذكي بالصوت والنص." },
  { icon: "💬", name: "إدارة محادثات العملاء", en: "ACTES Customer Desk", url: "https://conversation-compass-customer-trails.lovable.app", img: "/app-conversation-compass-customer-trails.webp", desc: "محادثات البوت وواتساب، الطلبات والدعم، عروض الأسعار، الأصناف وحساب المنظومات." },
];

function Index() {
  return (
    <main dir="rtl" className="min-h-screen bg-background px-3 py-6">
      <div className="mx-auto max-w-xl">
        <header className="mb-5 text-center">
          <div className="mx-auto mb-2 grid h-12 w-12 place-items-center rounded-xl bg-primary text-2xl shadow-lg">☀️</div>
          <h1 className="text-2xl font-bold text-foreground">تطبيقات أكتس</h1>
          <p className="mt-0.5 text-xs text-muted-foreground">ACTES Apps — كل أدواتك في مكان واحد</p>
        </header>
        <ul className="grid gap-3 sm:grid-cols-2">
          {apps.map((a) => (
            <li key={a.url}>
              <a href={a.url} className="group block h-full overflow-hidden rounded-xl border bg-card shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md">
                <span className="block overflow-hidden border-b bg-muted">
                  <img src={a.img} alt={`الصفحة الرئيسية لـ ${a.name}`} width={960} height={600} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.06]" />
                </span>
                <span className="flex items-start gap-2 px-3 py-2">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-accent text-sm">{a.icon}</span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-card-foreground">{a.name}</span>
                    <span className="block truncate text-[11px] font-medium text-primary" dir="ltr">{a.en}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-muted-foreground line-clamp-2">{a.desc}</span>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
