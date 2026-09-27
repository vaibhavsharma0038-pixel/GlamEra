import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { collections, products } from "@/lib/data";
import { ProductCard } from "@/components/shop/product-card";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return collections.map((collection) => ({
    slug: collection.href.split("/").pop()
  }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = collections.find(
    (item) => item.href.split("/").pop() === slug
  );

  return {
    title: collection?.title ?? "Collection",
    description: collection?.copy
  };
}

export default async function CollectionDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = collections.find(
    (item) => item.href.split("/").pop() === slug
  );

  if (!collection) {
    notFound();
  }

  const collectionProducts = products.filter(
    (product) => product.collection === collection.title
  );
  const visibleProducts = collectionProducts.length ? collectionProducts : products;

  return (
    <section className="container-lux py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
        Collection
      </p>
      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-end">
        <div>
          <h1 className="font-serif text-5xl leading-tight md:text-7xl">
            {collection.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-primary/66 dark:text-cream/66">
            {collection.copy}
          </p>
        </div>
        <div className="rounded-lg bg-primary p-6 text-cream">
          <p className="font-serif text-3xl">Made for daily glow.</p>
          <p className="mt-3 text-sm leading-6 text-cream/68">
            Waterproof, 18K gold plated, skin friendly, and shipped free.
          </p>
          <Button asChild className="mt-5" variant="gold">
            <Link href="/shop">
              Shop all <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
      <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
