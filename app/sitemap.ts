import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://docpoc.ma", lastModified: new Date() },
    { url: "https://docpoc.ma/search", lastModified: new Date() },
    { url: "https://docpoc.ma/questions", lastModified: new Date() }
  ];
}
