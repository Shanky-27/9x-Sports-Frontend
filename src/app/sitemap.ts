
import type { MetadataRoute } from "next";
import { supabase } from "@/src/lib/supabase";
import { getProductPath } from "@/src/lib/product-seo";

const BASE_URL = "https://www.nxsportsgear.com";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${BASE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/products`,
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  const { data, error } = await supabase
    .from("products")
    .select("id, name, updated_at")
    .eq("status", "active");

  if (error) {
    console.error("Sitemap product fetch error:", error);
    throw new Error("Unable to generate product sitemap");
  }

  const productPages: MetadataRoute.Sitemap = (data || []).map(
    (product) => ({
      url: `${BASE_URL}${getProductPath(product)}`,
      lastModified: product.updated_at
        ? new Date(product.updated_at)
        : undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  return [...staticPages, ...productPages];
}
