import Link from "next/link";
import { SERVICES, LOCATIONS } from "@/lib/pages-data";

const COLUMNS = [
  {
    title: "Courses",
    links: SERVICES.map((s) => ({ label: s.h1, href: `/${s.slug}` })),
  },
  {
    title: "Where We Teach",
    links: LOCATIONS.map((l) => ({ label: l.h1.replace("Online Quran Classes for Students in ", ""), href: `/${l.slug}` })),
  },
  {
    title: "Academy",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Teachers", href: "/teachers" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-emerald-deep/10 bg-emerald-dark py-14">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <span className="font-display text-lg text-ivory">
              VISION <span className="text-gold-champagne">QURAN</span> ACADEMY
            </span>
            <p className="mt-3 max-w-xs text-sm text-ivory/50 leading-relaxed">
              Online Quran classes with Tajweed for kids and adults, taught
              one-to-one, worldwide.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-champagne">
                {col.title}
              </p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-ivory/60 hover:text-ivory"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-ivory/10 pt-6 text-center">
          <p className="text-xs text-ivory/40">
            © {new Date().getFullYear()} Vision Quran Academy. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
