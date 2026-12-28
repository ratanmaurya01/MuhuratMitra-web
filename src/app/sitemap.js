// Update this date when static route content actually changes
const STATIC_LAST_MODIFIED = new Date("2026-12-28");

export default function sitemap() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://muhuratmitra.com";

  const routes = [
    { path: "", changeFrequency: "daily", priority: 1.0 },
    { path: "/panchang", changeFrequency: "daily", priority: 0.9 },
    { path: "/muhurat", changeFrequency: "weekly", priority: 0.8 },
    { path: "/festival-hub", changeFrequency: "weekly", priority: 0.8 },
    { path: "/pujas", changeFrequency: "weekly", priority: 0.8 },
    { path: "/pandits", changeFrequency: "weekly", priority: 0.8 },
    { path: "/assistant", changeFrequency: "monthly", priority: 0.7 },
  ];

  return routes.map(({ path, changeFrequency, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency,
    priority,
  }));
}
