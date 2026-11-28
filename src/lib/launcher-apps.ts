import connectIcon from "@/assets/actes-connect-icon.webp.asset.json";
import officeIcon from "@/assets/actes-office-icon.webp.asset.json";
import portalIcon from "@/assets/actes-portal-icon.webp.asset.json";
import catalogIcon from "@/assets/actes-catalog-icon.webp.asset.json";
import deskIcon from "@/assets/actes-desk-icon.webp.asset.json";

export const categories = [
  { id: "all", name: "الكل" },
  { id: "customers", name: "العملاء والمبيعات" },
  { id: "tools", name: "الأدوات والمستندات" },
  { id: "engineering", name: "الهندسة والمنتجات" },
] as const;

export type Category = (typeof categories)[number]["id"];

export const apps = [
  { category: "customers", icon: "🤝", iconImg: connectIcon.url, iconFocus: "launcher-focus-connect", name: "بوابة المهندسين والعملاء", en: "ACTES Solar Connect", url: "https://sunwise-engineer-networku.lovable.app", img: "/app-sunwise-engineer-networku.webp", desc: "ربط العملاء بالمهندسين، تسجيل المهندسين واعتمادهم، واستقبال الطلبات وعروض الأسعار." },
  { category: "tools", icon: "📄", iconImg: officeIcon.url, iconFocus: "launcher-focus-office", name: "أدوات مكتب أكتس", en: "ACTES Office Tools", url: "https://spark-paper-docs.lovable.app", img: "/app-spark-paper-docs.webp", desc: "تعديل ودمج وترجمة ملفات PDF وExcel، وضغط الملفات والصور والفيديو." },
  { category: "engineering", icon: "☀️", iconImg: portalIcon.url, iconFocus: "launcher-focus-portal", name: "شاشة أكتس", en: "ACTES Customer Portal", url: "https://swift-app-downloads-hub.lovable.app", img: "/app-swift-app-downloads-hub.webp", desc: "المنتجات والحلول، الدراسات الهندسية، المخططات الكهربائية، الجدوى الاقتصادية والتقارير." },
  { category: "engineering", icon: "📚", iconImg: catalogIcon.url, iconFocus: "launcher-focus-catalog", name: "الكتالوجات ودليل المنتجات", en: "ACTES Product Catalog", url: "https://catalog-project-compass.lovable.app", img: "/app-catalog-project-compass.webp", desc: "كتالوجات ومواصفات المنتجات مع مساعد ذكي بالصوت والنص." },
  { category: "customers", icon: "💬", iconImg: deskIcon.url, iconFocus: "launcher-focus-desk", name: "إدارة محادثات العملاء", en: "ACTES Customer Desk", url: "https://conversation-compass-customer-trails.lovable.app", img: "/app-conversation-compass-customer-trails.webp", desc: "محادثات البوت وواتساب، الطلبات والدعم، عروض الأسعار، الأصناف وحساب المنظومات." },
];

function normalizeSearch(value: string) {
  return value.toLocaleLowerCase().normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").trim();
}

export function filterApps(query: string, category: Category) {
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  return apps.filter((app) => {
    if (category !== "all" && app.category !== category) return false;
    const searchable = normalizeSearch(`${app.name} ${app.en} ${app.desc}`);
    return terms.every((term) => searchable.includes(term));
  });
}