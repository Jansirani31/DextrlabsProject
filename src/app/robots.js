export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
    ],
    sitemap: "https://dextrlabs.com/sitemap.xml",
    host: "https://dextrlabs.com",
  };
}
