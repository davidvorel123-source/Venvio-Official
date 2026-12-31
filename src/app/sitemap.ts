import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/obchodni-podminky", "/ochrana-osobnich-udaju"].map((path) => ({
    url: `https://venvio.dev${path}`,
  }));
}
