import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import MobileCTA from "@/components/ui/MobileCTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { BLOG_POSTS, getPost } from "@/lib/blog-posts";
import { ALL_PAGES } from "@/lib/pages-data";
import { SITE_NAME, absoluteUrl } from "@/lib/site-config";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const related = post.relatedSlugs
    .map((slug) => ALL_PAGES.find((p) => p.slug === slug))
    .filter(Boolean);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    url: absoluteUrl(`/blog/${post.slug}`),
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME },
  };

  return (
    <main className="pb-16 md:pb-0">
      <Navbar />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <JsonLd data={articleSchema} />

      <article className="bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-2xl px-5 md:px-8">
          <p className="text-xs text-ink/40">
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}{" "}
            · {post.readingTime}
          </p>
          <h1 className="section-heading mt-3 text-3xl text-emerald-deep md:text-4xl leading-tight">
            {post.title}
          </h1>

          <div className="mt-8 flex flex-col gap-6">
            {post.body.map((block, i) => (
              <div key={i}>
                {block.heading && (
                  <h2 className="section-heading mb-3 text-xl text-emerald-deep">
                    {block.heading}
                  </h2>
                )}
                {block.paragraphs.map((p, j) => (
                  <p key={j} className="mb-3 text-ink/70 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {related.length > 0 && (
            <div className="mt-12 rounded-2xl border border-gold/20 bg-white/60 p-6">
              <p className="section-heading text-sm text-emerald-deep">
                Related Courses
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {related.map((r) => (
                  <Link
                    key={r!.slug}
                    href={`/${r!.slug}`}
                    className="rounded-full border border-emerald-deep/15 px-4 py-2 text-xs font-medium text-emerald-deep hover:border-gold hover:text-gold"
                  >
                    {r!.h1}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      <Footer />
      <FloatingWhatsApp />
      <MobileCTA />
    </main>
  );
}
