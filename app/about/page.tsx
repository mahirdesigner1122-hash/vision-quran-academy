import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import MobileCTA from "@/components/ui/MobileCTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { whatsappLinks } from "@/lib/whatsapp";
import { SITE_DESCRIPTION } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Vision Quran Academy",
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="pb-16 md:pb-0">
      <Navbar />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />

      <section className="bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <p className="eyebrow">About Us</p>
          <h1 className="section-heading mt-4 text-3xl text-emerald-deep md:text-4xl lg:text-5xl leading-tight">
            Guiding Hearts Through the Words of Allah
          </h1>

          <p className="mt-8 text-base leading-relaxed text-ink/70 md:text-lg">
            Vision Quran Academy is an online Quran education academy. We
            teach Quran Reading, Quran with Tajweed, Hifz (Quran
            memorization), Noorani Qaida, and Islamic Studies to children and
            adults through one-to-one online classes.
          </p>
          <p className="mt-5 text-base leading-relaxed text-ink/70 md:text-lg">
            Every class is personal — one student and one teacher — so
            lessons move at a pace that actually fits the learner, whether
            that&apos;s a young child starting with Arabic letters or an adult
            refining their Tajweed. Classes are conducted entirely online,
            which means students can join from wherever they live, at times
            that work with their own schedule and timezone.
          </p>
          <p className="mt-5 text-base leading-relaxed text-ink/70 md:text-lg">
            We offer a free trial class so you can experience how a class
            works — and meet your teacher — before deciding to enroll.
          </p>

          <h2 className="section-heading mt-12 text-2xl text-emerald-deep">
            What We Teach
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              "Noorani Qaida",
              "Quran Reading",
              "Quran with Tajweed",
              "Quran Memorization (Hifz)",
              "Islamic Studies",
              "Quran Translation",
            ].map((c) => (
              <li
                key={c}
                className="rounded-lg border border-emerald-deep/10 px-4 py-3 text-sm font-medium text-emerald-deep"
              >
                {c}
              </li>
            ))}
          </ul>

          <h2 className="section-heading mt-12 text-2xl text-emerald-deep">
            Our Teachers
          </h2>
          <p className="mt-4 text-ink/70 leading-relaxed">
            We work with both male and female teachers, so families can
            choose the fit that&apos;s right for them — particularly for female
            students and younger children. Visit our{" "}
            <a href="/teachers" className="text-gold underline underline-offset-2">
              Teachers page
            </a>{" "}
            to see who&apos;s currently teaching.
          </p>

          <div className="mt-10">
            <WhatsAppButton
              href={whatsappLinks.general}
              label="Talk to Us on WhatsApp"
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
