import type { MetadataRoute } from "next";
import { getProductsByCategory } from "@/server/db/products";
import { DOMAIN } from "@/constants/enums";

const staticRoutes: MetadataRoute.Sitemap = [
  {
    url: new URL("/", DOMAIN).toString(),
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    url: new URL("/categories", DOMAIN).toString(),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: new URL("/about", DOMAIN).toString(),
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: new URL("/contact", DOMAIN).toString(),
    changeFrequency: "monthly",
    priority: 0.6,
  },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    const categories = await getProductsByCategory();
    const products = categories.flatMap((category) => category.products);
    const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
      url: new URL(`/product-details/${product.id}`, DOMAIN).toString(),
      lastModified: product.updatedAt,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    return [...staticRoutes, ...productRoutes];
  } catch {
    return staticRoutes;
  }
}
