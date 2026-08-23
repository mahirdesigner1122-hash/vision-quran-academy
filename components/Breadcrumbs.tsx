import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export default function Breadcrumbs({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="pt-28 pb-2">
      <JsonLd data={breadcrumbSchema(items)} />
      <ol className="mx-auto flex max-w-content flex-wrap items-center gap-1.5 px-5 text-xs text-ink/50 md:px-8">
        {items.map((item, i) => (
          <li key={item.path} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight size={12} />}
            {i === items.length - 1 ? (
              <span aria-current="page" className="text-ink/70">
                {item.name}
              </span>
            ) : (
              <Link href={item.path} className="hover:text-emerald-deep">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
