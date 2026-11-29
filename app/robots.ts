import type { MetadataRoute } from "next";
import { SITE_URL } from "@/shared/utils/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/*/cart",
          "/*/checkout",
          "/*/bookings",
          "/*/booking-success",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
