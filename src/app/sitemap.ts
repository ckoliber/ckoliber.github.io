import type { MetadataRoute } from "next";
import { readdirSync } from "fs";

import { site } from "./site";
import { generateStaticParams as posts } from "./blog/[id]/page";

export const dynamic = "force-static";

// Every static page under src/app plus every blog post, so new pages are listed without editing this file
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = readdirSync("./src/app", { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith("page.tsx") && !file.includes("["))
    .map((file) => `/${file.replace(/page\.tsx$/, "")}`);
  const blog = (await posts()).map(({ id }) => `/blog/${id}/`);

  return [...pages, ...blog].map((path) => ({ url: site.url + path }));
}
