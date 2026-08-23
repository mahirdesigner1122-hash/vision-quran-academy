import Link from "next/link";
import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import MobileCTA from "@/components/ui/MobileCTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import JsonLd from "@/components/JsonLd";
import { whatsappLinks } from "@/lib/whatsapp";
import { courseSchema, faqSchema } from "@/lib/schema";
import type { PageContent } from "@/lib/pages-data";
import { ALL_PAGES } from "@/lib/pages-data";

export default function ServicePageTemplate({ page }: { page: PageContent }) {
  const related = page.relatedSlugs
    .map((slug) => ALL_PAGES.find((p) => p.slug === slug))
    .filter((p): p is PageContent => Boolean(p));

  return (
    <main className="pb-16 md:pb-0">
      <Navbar />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: page.h1, path: `/${page.slug}` },
        ]}
      />

      {page.kind === "service" && (
        <JsonLd
          data={courseSchema({
            name: page.h1,
            description: page.metaDescription,
            path: `/${page.slug}`,
          })}
        />
      )}
      <JsonLd data={faqSchema(page.faqs)} />

      <section className="bg-ivory pb-16 pt-6 md:pb-20">
        <div className="mx-auto max-w-content px-5 md:px-8">
          <p className="eyebrow">
            {page.kind === "service" ? "Course" : "Where We Teach"}
          </p>
          <h1 className="section-heading mt-4 max-w-3xl text-3xl text-emerald-deep md:text-4xl lg:text-5xl leading-tight">
            {page.h1}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/70 md:text-lg">
            {page.intro}
          </p>
          <div className="mt-8">
            <WhatsAppButton
              href={whatsappLinks.course(page.whatsappCourseName)}
              label="Ask on WhatsApp"
              variant="solid-gold"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-content gap-12 px-5 md:grid-cols-2 md:px-8">
          <div>
            <h2 className="section-heading text-2xl text-emerald-deep">
              Who This Is For
            </h2>
            <p className="mt-4 text-ink/70 leading-relaxed">{page.whoFor}</p>

            <h2 className="section-heading mt-10 text-2xl text-emerald-deep">
              How Online Classes Work
            </h2>
            <p className="mt-4 text-ink/70 leading-relaxed">
              {page.howItWorks}
            </p>
          </div>

          <div className="rounded-2xl border border-gold/20 bg-ivory/60 p-8">
            <h2 className="section-heading text-xl text-emerald-deep">
              What You&apos;ll Learn
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {page.whatYouLearn.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink/75">
                  <Check size={16} className="mt-0.5 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>

            <h3 className="section-heading mt-8 text-base text-emerald-deep">
              Teachers
            </h3>
            <p className="mt-2 text-sm text-ink/65 leading-relaxed">
              {page.teacherNote}
            </p>

            <h3 className="section-heading mt-6 text-base text-emerald-deep">
              Scheduling
            </h3>
            <p className="mt-2 text-sm text-ink/65 leading-relaxed">
              {page.scheduling}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-emerald-deep py-16 md:py-20">
        <div className="mx-auto max-w-content px-5 md:px-8">
          <h2 className="section-heading text-2xl text-ivory">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {page.faqs.map((f) => (
              <div key={f.q} className="rounded-xl border border-ivory/10 p-5">
                <p className="section-heading text-sm text-ivory">{f.q}</p>
                <p className="mt-2 text-sm text-ivory/60 leading-relaxed">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-ivory py-16 md:py-20">
          <div className="mx-auto max-w-content px-5 md:px-8">
            <h2 className="section-heading text-2xl text-emerald-deep">
              Related Courses
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/${r.slug}`}
                  className="rounded-full border border-emerald-deep/15 px-5 py-2.5 text-sm font-medium text-emerald-deep transition-colors hover:border-gold hover:text-gold"
                >
                  {r.h1}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-white py-16 text-center md:py-20">
        <div className="mx-auto max-w-xl px-5 md:px-8">
          <h2 className="section-heading text-2xl text-emerald-deep md:text-3xl">
            Ready to Begin?
          </h2>
          <p className="mt-3 text-ink/60">
            Book a free trial class and see how it works before you commit.
          </p>
          <div className="mt-6">
            <WhatsAppButton
              href={whatsappLinks.course(page.whatsappCourseName)}
              label="Book a Free Trial on WhatsApp"
              variant="solid-gold"
            />
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
      <MobileCTA />
    </main>
  );
}
