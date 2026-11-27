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
  { icon: "🤝", name: "بوابة المهندسين والعملاء", en: "ACTES Solar Connect", url: "https://sunwise-engineer-networku.lovable.app", desc: "ربط العملاء بالمهندسين، تسجيل المهندسين واعتمادهم، واستقبال الطلبات وعروض الأسعار." },
  { icon: "📄", name: "أدوات مكتب أكتس", en: "ACTES Office Tools", url: "https://spark-paper-docs.lovable.app", desc: "تعديل ودمج وترجمة ملفات PDF وExcel، وضغط الملفات والصور والفيديو." },
  { icon: "☀️", name: "شاشة أكتس", en: "ACTES Customer Portal", url: "https://swift-app-downloads-hub.lovable.app", desc: "المنتجات والحلول، الدراسات الهندسية، المخططات الكهربائية، الجدوى الاقتصادية والتقارير." },
  { icon: "📚", name: "الكتالوجات ودليل المنتجات", en: "ACTES Product Catalog", url: "https://catalog-project-compass.lovable.app", desc: "كتالوجات ومواصفات المنتجات مع مساعد ذكي بالصوت والنص." },
  { icon: "💬", name: "إدارة محادثات العملاء", en: "ACTES Customer Desk", url: "https://conversation-compass-customer-trails.lovable.app", desc: "محادثات البوت وواتساب، الطلبات والدعم، عروض الأسعار، الأصناف وحساب المنظومات." },
];

function Index() {
  return (
    <main dir="rtl" className="min-h-screen bg-background px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 text-center">
          <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-2xl bg-primary text-3xl shadow-lg">☀️</div>
          <h1 className="text-3xl font-bold text-foreground">تطبيقات أكتس</h1>
          <p className="mt-1 text-sm text-muted-foreground">ACTES Apps — كل أدواتك في مكان واحد</p>
        </header>
        <ul className="grid gap-4 sm:grid-cols-2">
          {apps.map((a) => (
            <li key={a.url}>
              <a href={a.url} className="flex h-full gap-4 rounded-2xl border bg-card p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-accent text-3xl">{a.icon}</span>
                <span className="min-w-0">
                  <span className="block font-bold text-card-foreground">{a.name}</span>
                  <span className="block text-xs font-medium text-primary" dir="ltr">{a.en}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{a.desc}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
