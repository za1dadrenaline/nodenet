
import type { MetadataRoute } from "next";

const BASE_URL = "https://www.nodenet.in";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
  url: `${BASE_URL}/about`,
  changeFrequency: "monthly",
  priority: 0.7,
},
{
  url: `${BASE_URL}/services`,
  changeFrequency: "monthly",
  priority: 0.9,
},
{
  url: `${BASE_URL}/portfolio`,
  changeFrequency: "weekly",
  priority: 0.8,
},
{
  url: `${BASE_URL}/contact`,
  changeFrequency: "monthly",
  priority: 0.7,
},
  ];
}
