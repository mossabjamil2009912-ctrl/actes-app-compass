import connectIcon from "@/assets/actes-connect-icon.webp.asset.json";
import officeIcon from "@/assets/actes-office-icon.webp.asset.json";
import portalIcon from "@/assets/actes-portal-icon.webp.asset.json";
import catalogIcon from "@/assets/actes-catalog-icon.webp.asset.json";
import deskIcon from "@/assets/actes-desk-icon.webp.asset.json";

export const apps = [
  { iconImg: deskIcon.url, name: "إدارة محادثات العملاء", en: "ACTES Customer Desk", url: "https://conversation-compass-customer-trails.lovable.app" },
  { iconImg: catalogIcon.url, name: "الكتالوجات ودليل المنتجات", en: "ACTES Product Catalog", url: "https://catalog-project-compass.lovable.app" },
  { iconImg: officeIcon.url, name: "أدوات مكتب أكتس", en: "ACTES Office Tools", url: "https://spark-paper-docs.lovable.app" },
  { iconImg: portalIcon.url, name: "شاشة أكتس", en: "ACTES Customer Portal", url: "https://swift-app-downloads-hub.lovable.app" },
  { iconImg: connectIcon.url, name: "بوابة المهندسين والعملاء", en: "ACTES Solar Connect", url: "https://sunwise-engineer-networku.lovable.app", portrait: true },
];

export function getAppId(app: (typeof apps)[number]) {
  return new URL(app.url).hostname.split(".")[0] ?? "";
}

export function getAppById(id: string) {
  return apps.find((app) => getAppId(app) === id);
}

export function getAppLaunchTarget(app: (typeof apps)[number]) {
  return "openExternal" in app && app.openExternal
    ? { external: true as const, href: app.url, target: "_blank" as const, rel: "noopener noreferrer" }
    : { external: false as const, appId: getAppId(app) };
}

export function getFreshAppUrl(url: string, stamp: number) {
  const fresh = new URL(url);
  fresh.searchParams.delete("t");
  fresh.searchParams.set("v", String(stamp));
  fresh.searchParams.set("sw", "off");
  return fresh.toString();
}
