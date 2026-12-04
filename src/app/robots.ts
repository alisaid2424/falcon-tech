import { DOMAIN } from "@/constants/enums";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/profile",
          "/cart",
          "/checkout",
          "/order-details",
          "/payment-confirm",
          "/signin",
          "/signup",
          "/api",
        ],
      },
    ],
    sitemap: new URL("/sitemap.xml", DOMAIN).toString(),
    host: DOMAIN,
  };
}
