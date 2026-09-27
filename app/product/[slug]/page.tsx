import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  Heart,
  PackageCheck,
  ShieldCheck,
  Star,
  Truck
} from "lucide-react";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/shop/product-card";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return {
    title: product?.name ?? "Product",
    description: product?.description
  };
}

export default async function ProductPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <section className="container-lux py-10">
        <nav className="mb-8 flex items-center gap-2 text-sm text-primary/58 dark:text-cream/58">
          <Link href="/">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/shop">Shop</Link>
          <ChevronRight className="h-4 w-4" />
          <span>{product.name}</span>
        </nav>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {product.gallery.map((image) => (
              <div
                key={image}
                className="relative aspect-[4/5] overflow-hidden rounded-lg bg-pearl"
              >
                <Image
                  src={image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 34vw, 50vw"
                />
              </div>
            ))}
          </div>
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <Badge>{product.badge}</Badge>
            <h1 className="mt-5 font-serif text-5xl leading-tight">
              {product.name}
            </h1>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <Star className="h-4 w-4 fill-accent text-accent" />
              {product.rating} ({product.reviews} reviews)
            </div>
            <p className="mt-6 text-3xl font-semibold">₹{product.price}</p>
            <p className="mt-5 leading-8 text-primary/66 dark:text-cream/66">
              {product.description}
            </p>
            <div className="mt-7 grid gap-3 text-sm">
              <p className="rounded-lg border p-4">{product.metal}</p>
              <p className="rounded-lg border p-4">{product.finish}</p>
            </div>
            <div className="mt-8 flex gap-3">
              <Button variant="gold" size="lg" className="flex-1">
                Add to cart
              </Button>
              <Button variant="outline" size="icon" aria-label="Add to wishlist">
                <Heart className="h-5 w-5" />
              </Button>
            </div>
            <div className="mt-8 grid gap-3 text-sm">
              {[
                [Truck, "Free shipping across India"],
                [ShieldCheck, "Waterproof and anti-tarnish"],
                [PackageCheck, "Premium gift packaging available"]
              ].map(([Icon, text]) => (
                <div key={text as string} className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-accent" />
                  {text as string}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="container-lux py-16">
        <h2 className="font-serif text-4xl">Related products</h2>
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {products
            .filter((item) => item.id !== product.id)
            .map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
        </div>
      </section>
    </>
  );
}
