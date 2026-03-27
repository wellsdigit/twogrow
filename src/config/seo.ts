import type { Metadata } from "next";

export const defaultMetadata: Metadata = {
  title: "WeLove",
  description: "A Next.js starter scaffolded for rapid product surfaces.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "WeLove",
    description: "A Next.js starter scaffolded for rapid product surfaces.",
  },
};

export function buildTitle(pageTitle?: string) {
  return pageTitle ? `${pageTitle} | WeLove` : "WeLove";
}
