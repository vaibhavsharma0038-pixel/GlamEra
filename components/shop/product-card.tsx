"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      className="group"
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-pearl">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute left-4 top-4">
            <Badge>{product.badge}</Badge>
          </div>
          <button
            aria-label={`Add ${product.name} to wishlist`}
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-cream/82 text-primary backdrop-blur transition hover:bg-accent"
          >
            <Heart className="h-5 w-5" />
          </button>
          <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
            <Button variant="gold" className="w-full">
              <ShoppingBag className="h-4 w-4" />
              Quick Add
            </Button>
          </div>
        </div>
      </Link>
      <div className="mt-4">
        <div className="flex items-center justify-between gap-3">
          <Link
            href={`/product/${product.slug}`}
            className="font-medium hover:text-accent"
          >
            {product.name}
          </Link>
          <div className="flex items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-accent text-accent" />
            {product.rating}
          </div>
        </div>
        <p className="mt-1 text-sm text-primary/58 dark:text-cream/58">
          {product.metal} • {product.finish}
        </p>
        <div className="mt-2 flex items-center gap-2">
          <span className="font-semibold">₹{product.price}</span>
          {product.originalPrice ? (
            <span className="text-sm text-primary/42 line-through dark:text-cream/42">
              ₹{product.originalPrice}
            </span>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
