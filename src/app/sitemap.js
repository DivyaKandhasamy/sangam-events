import { SITE_URL } from "@/data/business";

export default function sitemap() {
  return [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
