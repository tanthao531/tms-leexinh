import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { rooms } from "@/data/rooms";

// Khi thêm trang mới, nhớ thêm đường dẫn vào đây.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/can-ho",
    "/tien-ich",
    "/thu-vien-anh",
    "/vi-tri",
    "/gioi-thieu",
    "/lien-he",
    ...rooms.map((r) => `/can-ho/${r.slug}`),
  ];

  // Không khai lastModified: ngày "giả" theo mỗi lần build khiến Google bỏ qua trường này.
  return paths.map((path) => ({ url: `${siteConfig.url}${path}` }));
}