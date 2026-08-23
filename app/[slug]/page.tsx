import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_PAGES, getPageContent } from "@/lib/pages-data";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { SITE_NAME } from "@/lib/site-config";

export function generateStaticParams() {
  return ALL_PAGES.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const page = getPageContent(params.slug);
  if (!page) return {};

  return {
    title: page.title,
    description: page.metaDescription,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      title: `${page.title} | ${SITE_NAME}`,
      description: page.metaDescription,
      url: `/${page.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.metaDescription,
    },
  };
}

export default function ServiceOrLocationPage({
  params,
}: {
  params: { slug: string };
}) {
  const page = getPageContent(params.slug);
  if (!page) notFound();
  return <ServicePageTemplate page={page} />;
}
