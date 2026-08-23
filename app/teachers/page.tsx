import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import MobileCTA from "@/components/ui/MobileCTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { whatsappLinks } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Our Teachers",
  description:
    "Meet the teachers at Vision Quran Academy — male and female teachers covering Quran reading, Tajweed, Hifz and Islamic Studies.",
  alternates: { canonical: "/teachers" },
};

const TEACHERS = [
  { name: "Mahir", gender: "Male", focus: "Quran Reading & Tajweed" },
  { name: "Hafiz Ather", gender: "Male", focus: "Hifz & Revision" },
  { name: "Ustadha Wareesha", gender: "Female", focus: "Quran & Tajweed" },
  { name: "Ustadha Laiba", gender: "Female", focus: "Islamic Studies & Seerah" },
  { name: "Ustadha Kulsoom", gender: "Female", focus: "Hifz & Revision" },
];

export default function TeachersPage() {
  return (
    <main className="pb-16 md:pb-0">
      <Navbar />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Teachers", path: "/teachers" }]} />

      <section className="bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-content px-5 md:px-8">
          <p className="eyebrow">Our Teachers</p>
          <h1 className="section-heading mt-4 max-w-2xl text-3xl text-emerald-deep md:text-4xl lg:text-5xl leading-tight">
            Learn With Dedicated Male and Female Teachers
          </h1>
          <p className="mt-6 max-w-2xl text-ink/70 leading-relaxed">
            All classes are one-to-one, and both male and female teachers are
            available — helpful for families who prefer a particular teacher
            for a daughter or young child. Detailed qualifications and
            experience for each teacher will be added here as we confirm and
            publish them.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEACHERS.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-emerald-deep/10 bg-white p-7"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-deep/10 font-display text-lg text-emerald-deep">
                  {t.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </div>
                <h2 className="section-heading mt-5 text-lg text-emerald-deep">
                  {t.name}
                </h2>
                <p className="mt-1 text-sm text-gold">{t.focus}</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-ink/40">
                  {t.gender} Teacher
                </p>
                <p className="mt-4 text-xs italic text-ink/40">
                  Qualifications and experience details: to be added.
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-gold/20 bg-white/60 p-8 text-center">
            <h2 className="section-heading text-xl text-emerald-deep">
              Not Sure Who&apos;s Right for You?
            </h2>
            <p className="mt-2 text-sm text-ink/60">
              Tell us your goals, age group, and teacher preference on
              WhatsApp, and we&apos;ll help you choose.
            </p>
            <div className="mt-6">
              <WhatsAppButton
                href={whatsappLinks.teacher}
                label="Ask About Our Teachers"
                variant="solid-gold"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
      <MobileCTA />
    </main>
  );
}
