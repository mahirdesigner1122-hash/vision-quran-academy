import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import MobileCTA from "@/components/ui/MobileCTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import { BLOG_POSTS } from "@/lib/blog-posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical guidance on learning Quran online — Tajweed, memorization, choosing a teacher, and getting started as a beginner.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <main className="pb-16 md:pb-0">
      <Navbar />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]} />

      <section className="bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-content px-5 md:px-8">
          <p className="eyebrow">Blog</p>
          <h1 className="section-heading mt-4 text-3xl text-emerald-deep md:text-4xl">
            Guidance for Learning Quran Online
          </h1>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl border border-emerald-deep/10 bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(6,59,43,0.1)]"
              >
                <p className="text-xs text-ink/40">{post.readingTime}</p>
                <h2 className="section-heading mt-3 text-xl text-emerald-deep group-hover:text-gold">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">
                  {post.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
      <MobileCTA />
    </main>
  );
}
