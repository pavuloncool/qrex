import type { Metadata } from "next";
import { absoluteUrl } from "./utils";
import { site } from "./site";

type MetadataInput = {
  title: string;
  description: string;
  pathname?: string;
  noIndex?: boolean;
};

export function buildMetadata({
  title,
  description,
  pathname = "/",
  noIndex = false,
}: MetadataInput): Metadata {
  const url = absoluteUrl(pathname);

  return {
    title,
    description,
    alternates: { canonical: url },
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      type: "website",
      images: [{ url: "/opengraph-image" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        }
      : undefined,
  };
}
