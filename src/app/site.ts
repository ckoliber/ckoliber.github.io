import type { Metadata } from "next";

import { homepage } from "../../package.json";

export const site = { url: homepage, name: "Hoomaan Nemati" };

// Per-page title, description, canonical URL and link previews (Open Graph replaces the layout's, so it is set here)
export function meta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: path,
      images: { url: "/og.png", width: 1200, height: 630, alt: site.name },
    },
    twitter: { card: "summary_large_image", creator: "@ckoliber", title, description, images: "/og.png" },
  };
}
