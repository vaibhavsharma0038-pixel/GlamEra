"use client";

import { useMemo, useState } from "react";
import * as Checkbox from "@radix-ui/react-checkbox";
import * as Slider from "@radix-ui/react-slider";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/shop/product-card";
import { Button } from "@/components/ui/button";

const filters = ["Necklaces", "Earrings", "Rings", "Bracelets"];

export function ShopGrid() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategories = searchParams
    .getAll("category")
    .map((category) => normalizeCategory(category))
    .filter(Boolean) as string[];
  const initialSearch = searchParams.get("search") ?? "";
  const [selectedCategories, setSelectedCategories] =
    useState<string[]>(initialCategories);
  const [priceLimit, setPriceLimit] = useState(Number(searchParams.get("max")) || 5000);
  const [sortBy, setSortBy] = useState(searchParams.get("sort") ?? "featured");
  const [searchTerm, setSearchTerm] = useState(initialSearch);

  const visibleProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const expandedProducts = [...products, ...products].map((product, index) => ({
      ...product,
      id: `${product.id}-${index}`
    }));

    const filtered = expandedProducts.filter((product) => {
      const categoryMatch =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category);
      const priceMatch = product.price <= priceLimit;
      const searchMatch =
        !query ||
        [
          product.name,
          product.category,
          product.collection,
          product.finish,
          product.metal,
          product.description
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);

      return categoryMatch && priceMatch && searchMatch;
    });

    return filtered.sort((a, b) => {
      if (sortBy === "newest") {
        return b.badge.localeCompare(a.badge);
      }
      if (sortBy === "price-low") {
        return a.price - b.price;
      }
      if (sortBy === "rating") {
        return b.rating - a.rating;
      }

      return b.reviews - a.reviews;
    });
  }, [priceLimit, searchTerm, selectedCategories, sortBy]);

  function toggleCategory(category: string) {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category]
    );
  }

  function applyFilters() {
    const params = new URLSearchParams();

    selectedCategories.forEach((category) =>
      params.append("category", category.toLowerCase())
    );

    if (searchTerm.trim()) {
      params.set("search", searchTerm.trim());
    }

    if (priceLimit < 5000) {
      params.set("max", String(priceLimit));
    }

    if (sortBy !== "featured") {
      params.set("sort", sortBy);
    }

    router.push(`/shop${params.toString() ? `?${params.toString()}` : ""}`);
  }

  function resetFilters() {
    setSelectedCategories([]);
    setPriceLimit(5000);
    setSortBy("featured");
    setSearchTerm("");
    router.push("/shop");
  }

  return (
    <div className="container-lux grid gap-10 py-12 lg:grid-cols-[280px_1fr]">
      <aside className="h-fit rounded-lg border bg-white/58 p-6 shadow-[0_18px_60px_rgba(7,26,53,0.06)] dark:bg-white/5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xl font-semibold">
            <SlidersHorizontal className="h-5 w-5" />
            Filters
          </div>
          <button
            aria-label="Reset filters"
            className="grid h-9 w-9 place-items-center rounded-full border transition hover:border-accent hover:text-accent"
            onClick={resetFilters}
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

        <label className="relative mt-6 block">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/45 dark:text-cream/45" />
          <input
            className="h-11 w-full rounded-full border bg-cream/80 pl-11 pr-4 text-sm outline-none ring-accent/20 transition focus:border-accent/60 focus:ring-4 dark:bg-primary"
            placeholder="Search shop..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                applyFilters();
              }
            }}
          />
        </label>

        <div className="mt-7 grid gap-4">
          {filters.map((filter) => (
            <label
              key={filter}
              className="flex cursor-pointer items-center gap-4 rounded-lg p-2 text-base transition hover:bg-primary/5 dark:hover:bg-cream/8"
            >
              <Checkbox.Root
                checked={selectedCategories.includes(filter)}
                onCheckedChange={() => toggleCategory(filter)}
                className="grid h-9 w-9 place-items-center rounded-lg border border-primary/25 bg-cream data-[state=checked]:border-accent data-[state=checked]:bg-accent dark:bg-primary"
              >
                <Checkbox.Indicator>
                  <Check className="h-5 w-5 text-primary" />
                </Checkbox.Indicator>
              </Checkbox.Root>
              {filter}
            </label>
          ))}
        </div>

        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="text-sm font-semibold">Price range</p>
            <p className="text-sm text-primary/58 dark:text-cream/58">
              Up to Rs. {priceLimit}
            </p>
          </div>
          <Slider.Root
            value={[priceLimit]}
            min={500}
            max={5000}
            step={100}
            onValueChange={([value]) => setPriceLimit(value)}
            className="relative flex h-6 items-center"
          >
            <Slider.Track className="relative h-1.5 flex-1 rounded-full bg-primary/12">
              <Slider.Range className="absolute h-full rounded-full bg-accent" />
            </Slider.Track>
            <Slider.Thumb className="block h-6 w-6 rounded-full border border-primary/15 bg-cream shadow-glow outline-none ring-accent/20 transition focus:ring-4" />
          </Slider.Root>
        </div>

        <Button className="mt-8 w-full" variant="gold" onClick={applyFilters}>
          Apply Filters
        </Button>
      </aside>

      <section>
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-primary/58 dark:text-cream/58">
              {visibleProducts.length} pieces found
            </p>
            <h1 className="mt-2 font-serif text-4xl md:text-5xl">
              {searchTerm.trim() ? `Results for "${searchTerm.trim()}"` : "Shop GlamEra"}
            </h1>
          </div>
          <select
            className="h-11 rounded-full border bg-cream px-4 text-sm outline-none ring-accent/20 transition focus:border-accent/60 focus:ring-4 dark:bg-primary"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="featured">Sort by: Featured</option>
            <option value="newest">Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {selectedCategories.length || searchTerm || priceLimit < 5000 ? (
          <div className="mb-7 flex flex-wrap gap-2">
            {selectedCategories.map((category) => (
              <button
                key={category}
                className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-medium"
                onClick={() => toggleCategory(category)}
              >
                {category}
                <X className="h-3.5 w-3.5" />
              </button>
            ))}
            {searchTerm ? (
              <button
                className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-medium"
                onClick={() => setSearchTerm("")}
              >
                {searchTerm}
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        ) : null}

        {visibleProducts.length ? (
          <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border bg-white/54 p-10 text-center dark:bg-white/5">
            <p className="font-serif text-3xl">No matching pieces yet.</p>
            <p className="mt-3 text-primary/62 dark:text-cream/62">
              Try another category, higher price range, or a simpler search term.
            </p>
            <Button className="mt-6" variant="gold" onClick={resetFilters}>
              Reset filters
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}

function normalizeCategory(value: string) {
  return filters.find((filter) => filter.toLowerCase() === value.toLowerCase());
}
