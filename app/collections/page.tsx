import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { collections } from "@/lib/data";

export default function CollectionsPage() {
  return (
    <section className="container-lux py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
        Collections
      </p>
      <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
        Curated edits for every version of your glow.
      </h1>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {collections.map((collection) => (
          <Link
            key={collection.title}
            href={collection.href}
            className="rounded-lg border p-8 transition hover:-translate-y-1 hover:shadow-glow"
          >
            <h2 className="font-serif text-4xl">{collection.title}</h2>
            <p className="mt-5 leading-7 text-primary/62 dark:text-cream/62">
              {collection.copy}
            </p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
              Explore <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
