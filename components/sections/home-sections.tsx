"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Gift,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Stars,
  Truck,
  WandSparkles
} from "lucide-react";
import { categories, collections, products, testimonials } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/shop/product-card";

export function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <ProductRail title="Best Sellers" subtitle="The pieces GlamEra customers wear on repeat." />
      <FeatureStudio />
      <Collections />
      <WhyGlamEra />
      <ProductRail
        title="New Arrivals"
        subtitle="Fresh drops with waterproof, anti-tarnish confidence."
      />
      <Testimonials />
      <InstagramNewsletter />
    </>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-112px)] overflow-hidden bg-jewel-radial">
      <div className="container-lux grid min-h-[calc(100vh-112px)] items-center gap-10 py-14 lg:grid-cols-[1.02fr_0.98fr]">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <Badge>Luxury Look. Affordable Forever.</Badge>
          <h1 className="mt-6 font-serif text-5xl leading-[1.02] text-balance md:text-7xl">
            Everyday jewellery that keeps its glow.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-primary/68 dark:text-cream/72">
            Waterproof, anti-tarnish, 18K gold plated pieces made for skin,
            style, and real life.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="gold" size="lg">
              <Link href="/shop">
                Shop the Edit <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/collections">Explore Collections</Link>
            </Button>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4">
            {["Waterproof", "18K Plated", "Skin Friendly", "Free Shipping"].map(
              (item) => (
                <div key={item} className="glass rounded-lg px-4 py-3 text-sm">
                  {item}
                </div>
              )
            )}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-glow">
            <Image
              src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1300&q=90"
              alt="Gold GlamEra jewellery styled on cream silk"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 48vw, 100vw"
            />
          </div>
          <div className="glass absolute -bottom-6 left-6 right-6 rounded-lg p-5 shadow-glow">
            <p className="font-serif text-2xl">The Forever Finish</p>
            <p className="mt-1 text-sm text-primary/64 dark:text-cream/64">
              Premium plating tested for daily wear, humidity, and gifting.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="container-lux py-20">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Shop by category
          </p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">
            Polished for every day.
          </h2>
        </div>
        <Button asChild variant="ghost" className="hidden sm:inline-flex">
          <Link href="/shop">View all</Link>
        </Button>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <Link
            href={category.href}
            key={category.name}
            className="group relative aspect-[3/4] overflow-hidden rounded-lg bg-pearl"
          >
            <Image
              src={category.image}
              alt={category.name}
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
              sizes="(min-width: 1024px) 25vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-cream">
              <span className="font-serif text-3xl">{category.name}</span>
              <ArrowRight className="h-5 w-5" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ProductRail({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="container-lux py-16">
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-4xl md:text-5xl">{title}</h2>
          <p className="mt-3 text-primary/62 dark:text-cream/62">{subtitle}</p>
        </div>
        <Button asChild variant="outline" className="hidden sm:inline-flex">
          <Link href="/shop">Shop all</Link>
        </Button>
      </div>
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={`${title}-${product.id}`} product={product} />
        ))}
      </div>
    </section>
  );
}

function FeatureStudio() {
  const features = [
    ["AI Jewelry Finder Quiz", WandSparkles, "Personalized picks in under a minute."],
    ["Virtual Try-On", Sparkles, "Preview earrings and necklaces before checkout."],
    ["Gift Finder", Gift, "Occasion-led gifting with budget and style filters."],
    ["Loyalty Rewards", Stars, "Earn glow points on every purchase."]
  ] as const;

  return (
    <section className="bg-primary py-20 text-cream">
      <div className="container-lux grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Premium startup features
          </p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">
            Smarter luxury, made effortless.
          </h2>
          <p className="mt-5 leading-7 text-cream/68">
            GlamEra blends premium merchandising with useful digital services:
            try-on, gifting, rewards, care, and support.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map(([title, Icon, copy]) => (
            <div
              key={title}
              className="rounded-lg border border-cream/10 bg-cream/8 p-6 backdrop-blur"
            >
              <Icon className="h-6 w-6 text-accent" />
              <p className="mt-5 font-serif text-2xl">{title}</p>
              <p className="mt-2 text-sm leading-6 text-cream/64">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Collections() {
  return (
    <section className="container-lux py-20">
      <div className="grid gap-5 lg:grid-cols-3">
        {collections.map((collection, index) => (
          <Link
            href={collection.href}
            key={collection.title}
            className="group rounded-lg border bg-white/54 p-7 transition hover:-translate-y-1 hover:shadow-glow dark:bg-white/5"
          >
            <span className="text-sm text-accent">0{index + 1}</span>
            <h2 className="mt-8 font-serif text-4xl">{collection.title}</h2>
            <p className="mt-4 leading-7 text-primary/62 dark:text-cream/62">
              {collection.copy}
            </p>
            <div className="mt-8 flex items-center gap-2 text-sm font-semibold">
              Discover <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function WhyGlamEra() {
  const reasons = [
    [ShieldCheck, "Anti-tarnish coating"],
    [BadgeCheck, "Skin friendly metals"],
    [Truck, "Free shipping"],
    [PackageCheck, "Premium gift packaging"]
  ] as const;

  return (
    <section className="bg-pearl py-20 dark:bg-white/5">
      <div className="container-lux grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div className="relative min-h-[420px] overflow-hidden rounded-lg">
          <Image
            src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1200&q=88"
            alt="Layered gold necklace detail"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
        </div>
        <div className="self-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Why GlamEra
          </p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">
            Designed for the way you actually live.
          </h2>
          <p className="mt-5 leading-8 text-primary/66 dark:text-cream/66">
            Jewellery should not ask you to slow down. Our pieces are made to
            move from showers to celebrations with lasting shine and comfort.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {reasons.map(([Icon, label]) => (
              <div key={label} className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="container-lux py-20">
      <div className="mb-10 max-w-2xl">
        <h2 className="font-serif text-4xl md:text-5xl">Loved in real life.</h2>
        <p className="mt-3 text-primary/62 dark:text-cream/62">
          Verified notes from customers who wanted shine without stress.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((item) => (
          <figure key={item.name} className="rounded-lg border p-7">
            <div className="flex gap-1 text-accent">
              {Array.from({ length: 5 }).map((_, index) => (
                <StarIcon key={index} />
              ))}
            </div>
            <blockquote className="mt-6 font-serif text-2xl leading-9">
              “{item.quote}”
            </blockquote>
            <figcaption className="mt-6 text-sm text-primary/58 dark:text-cream/58">
              {item.name} • {item.meta}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function StarIcon() {
  return <span aria-hidden="true">★</span>;
}

function InstagramNewsletter() {
  return (
    <section className="container-lux pb-20">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            @glameraofficial
          </p>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {products.slice(0, 3).map((product) => (
              <div
                key={product.id}
                className="relative aspect-square overflow-hidden rounded-lg bg-pearl"
              >
                <Image
                  src={product.image}
                  alt={`${product.name} social post`}
                  fill
                  className="object-cover"
                  sizes="33vw"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg bg-primary p-8 text-cream">
          <p className="font-serif text-4xl">Join the inner circle.</p>
          <p className="mt-4 leading-7 text-cream/68">
            Early access to drops, styling edits, care tips, and members-only
            rewards.
          </p>
          <label className="mt-7 flex flex-col gap-3 sm:flex-row">
            <input
              className="h-12 min-w-0 flex-1 rounded-full border border-cream/16 bg-cream/10 px-5 text-sm outline-none ring-accent/20 transition placeholder:text-cream/45 focus:ring-4"
              placeholder="Email address"
              type="email"
            />
            <Button variant="gold">Subscribe</Button>
          </label>
        </div>
      </div>
    </section>
  );
}
