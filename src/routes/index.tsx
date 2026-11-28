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
              <a href={a.url} className="group block h-full overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md">
                <span className="block bg-linear-to-br from-accent via-background to-primary/25 p-3">
                  <span className="block overflow-hidden rounded-xl shadow-md ring-1 ring-black/5">
                    <img src={a.img} alt={`الصفحة الرئيسية لـ ${a.name}`} width={960} height={600} loading="lazy" className="aspect-[16/10] w-full bg-muted object-cover transition duration-300 group-hover:scale-105" />
                  </span>
                </span>
                <span className="flex gap-3 p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent text-xl">{a.icon}</span>
                  <span className="min-w-0">
                    <span className="block font-bold text-card-foreground">{a.name}</span>
                    <span className="block text-xs font-medium text-primary" dir="ltr">{a.en}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{a.desc}</span>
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
