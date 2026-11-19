import { siteUrl } from "@/content/seo";

const routes = [
  { path: "", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/quotation", priority: 0.9 },
  { path: "/contact", priority: 0.8 },
  { path: "/about-us", priority: 0.7 },
  { path: "/team", priority: 0.7 },
];

export default function sitemap() {
  return routes.map(({ path, priority }) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
