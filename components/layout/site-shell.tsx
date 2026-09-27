"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sparkles,
  Sun,
  User,
  X
} from "lucide-react";
import { useTheme } from "next-themes";
import { categories, collections, navLinks, products } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { CartDrawer } from "@/components/shop/cart-drawer";
import { AIChatAssistant } from "@/components/shop/ai-chat-assistant";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  const searchResults = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return products.slice(0, 3);
    }

    return products
      .filter((product) =>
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
          .includes(query)
      )
      .slice(0, 4);
  }, [searchTerm]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = searchTerm.trim();
    router.push(query ? `/shop?search=${encodeURIComponent(query)}` : "/shop");
    setSearchOpen(false);
  }

  return (
    <div className="min-h-screen bg-cream text-primary dark:bg-primary dark:text-cream">
      <div className="bg-primary px-4 py-2 text-center text-xs font-medium uppercase tracking-[0.22em] text-cream">
        Waterproof • 18K Gold Plated • Skin Friendly • Free Shipping
      </div>
      <header className="sticky top-0 z-40 border-b border-primary/10 bg-cream/86 backdrop-blur-xl dark:border-cream/10 dark:bg-primary/86">
        <nav className="container-lux flex h-20 items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </button>
            <BrandMark />
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            {navLinks.map((item) => (
              <div key={item.href} className="group/nav relative px-1 py-7">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-primary/78 transition hover:bg-primary/5 hover:text-accent dark:text-cream/78 dark:hover:bg-cream/8"
                >
                  {item.label}
                  {item.label === "Shop" || item.label === "Collections" ? (
                    <ChevronDown className="h-3.5 w-3.5" />
                  ) : null}
                </Link>
                {item.label === "Shop" ? <ShopMegaMenu /> : null}
                {item.label === "Collections" ? <CollectionsMegaMenu /> : null}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Search"
              onClick={() => setSearchOpen((value) => !value)}
            >
              <Search className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:inline-flex"
              aria-label="Toggle dark mode"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              <Sun className="hidden h-5 w-5 dark:block" />
              <Moon className="h-5 w-5 dark:hidden" />
            </Button>
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="hidden sm:inline-flex"
              aria-label="Wishlist"
            >
              <Link href="/wishlist">
                <Heart className="h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="hidden sm:inline-flex"
              aria-label="Account"
            >
              <Link href="/account">
                <User className="h-5 w-5" />
              </Link>
            </Button>
            <Button
              variant="gold"
              size="icon"
              aria-label="Cart"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag className="h-5 w-5" />
            </Button>
          </div>
        </nav>

        {searchOpen ? (
          <motion.form
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="container-lux pb-5"
            onSubmit={submitSearch}
          >
            <label className="relative block">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary/50 dark:text-cream/50" />
              <input
                className="h-12 w-full rounded-full border bg-white/80 pl-12 pr-32 text-sm outline-none ring-accent/20 transition focus:border-accent/60 focus:ring-4 dark:bg-white/8"
                placeholder="Search necklaces, hoops, gifts..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                autoFocus
              />
              <button
                className="absolute right-2 top-1/2 h-8 -translate-y-1/2 rounded-full bg-primary px-5 text-xs font-semibold uppercase tracking-[0.16em] text-cream transition hover:bg-accent hover:text-primary"
                type="submit"
              >
                Search
              </button>
            </label>
            <div className="mt-3 rounded-xl border bg-cream/95 p-3 shadow-glow dark:bg-primary/95">
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {searchResults.length ? (
                  searchResults.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="rounded-lg p-3 transition hover:bg-primary/5 dark:hover:bg-cream/8"
                    >
                      <p className="font-medium">{product.name}</p>
                      <p className="mt-1 text-xs text-primary/58 dark:text-cream/58">
                        {product.category} • Rs. {product.price}
                      </p>
                    </Link>
                  ))
                ) : (
                  <Link
                    href={`/shop?search=${encodeURIComponent(searchTerm)}`}
                    onClick={() => setSearchOpen(false)}
                    className="rounded-lg p-3 text-sm text-primary/64 transition hover:bg-primary/5 dark:text-cream/64 dark:hover:bg-cream/8"
                  >
                    No instant matches. View all results for "{searchTerm}".
                  </Link>
                )}
              </div>
            </div>
          </motion.form>
        ) : null}
      </header>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 bg-primary/35 backdrop-blur-sm lg:hidden">
          <motion.aside
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            className="h-full w-[86%] max-w-sm bg-cream p-6 dark:bg-primary"
          >
            <div className="flex items-center justify-between">
              <BrandMark onClick={() => setMenuOpen(false)} />
              <button aria-label="Close menu" onClick={() => setMenuOpen(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="mt-10 grid gap-5">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-lg font-medium"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-10 rounded-lg bg-primary p-5 text-cream dark:bg-cream dark:text-primary">
              <Sparkles className="mb-3 h-5 w-5 text-accent" />
              <p className="font-serif text-2xl">AI Jewelry Finder</p>
              <p className="mt-2 text-sm opacity-75">
                Discover pieces for your style, skin tone, and occasion.
              </p>
            </div>
          </motion.aside>
        </div>
      ) : null}

      <main>{children}</main>
      <Footer />
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
      <AIChatAssistant />
    </div>
  );
}

function BrandMark({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="group/brand block leading-none">
      <span className="relative inline-flex font-serif text-[2rem] font-semibold tracking-[-0.02em] text-primary dark:text-cream">
        GlamEra
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-75 bg-accent transition group-hover/brand:scale-x-100" />
      </span>
      <span className="mt-1 block text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-accent">
        Luxury Look. Affordable Forever.
      </span>
    </Link>
  );
}

function ShopMegaMenu() {
  return (
    <div className="invisible absolute left-1/2 top-[76px] grid w-[760px] -translate-x-1/2 translate-y-2 grid-cols-[1fr_1.2fr] gap-6 rounded-b-2xl border border-primary/10 bg-cream p-6 opacity-0 shadow-glow transition duration-200 group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100 group-focus-within/nav:visible group-focus-within/nav:translate-y-0 group-focus-within/nav:opacity-100 dark:border-cream/10 dark:bg-primary">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Shop by category
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="rounded-lg border border-transparent p-3 transition hover:border-accent/30 hover:bg-primary/5 dark:hover:bg-cream/8"
            >
              <p className="font-serif text-xl">{category.name}</p>
              <p className="mt-1 text-xs text-primary/58 dark:text-cream/58">
                Waterproof daily shine
              </p>
            </Link>
          ))}
        </div>
      </div>
      <div className="rounded-xl bg-primary p-5 text-cream dark:bg-cream dark:text-primary">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Featured picks
        </p>
        <div className="mt-3 grid gap-2">
          {products.slice(0, 3).map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              className="rounded-lg p-3 transition hover:bg-cream/10 dark:hover:bg-primary/8"
            >
              <p className="font-medium">{product.name}</p>
              <p className="mt-1 text-xs opacity-70">
                {product.collection} • Rs. {product.price}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function CollectionsMegaMenu() {
  return (
    <div className="invisible absolute left-1/2 top-[76px] grid w-[720px] -translate-x-1/2 translate-y-2 grid-cols-3 gap-3 rounded-b-2xl border border-primary/10 bg-cream p-6 opacity-0 shadow-glow transition duration-200 group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100 group-focus-within/nav:visible group-focus-within/nav:translate-y-0 group-focus-within/nav:opacity-100 dark:border-cream/10 dark:bg-primary">
      {collections.map((collection) => (
        <Link
          key={collection.title}
          href={collection.href}
          className="rounded-lg p-4 transition hover:bg-primary/5 dark:hover:bg-cream/8"
        >
          <p className="font-serif text-2xl">{collection.title}</p>
          <p className="mt-2 text-sm leading-6 text-primary/62 dark:text-cream/62">
            {collection.copy}
          </p>
        </Link>
      ))}
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-primary text-cream">
      <div className="container-lux grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-serif text-4xl">GlamEra</p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-cream/70">
            Luxury Look. Affordable Forever. Everyday anti-tarnish jewellery
            made for luminous routines and memorable gifting.
          </p>
        </div>
        {[
          ["Shop", "Necklaces", "Earrings", "Rings", "Bracelets"],
          ["Services", "Gift Finder", "Order Tracking", "Rewards", "Care Guide"],
          ["Connect", "Instagram", "Contact", "Wholesale", "Careers"]
        ].map(([title, ...items]) => (
          <div key={title}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              {title}
            </p>
            <div className="mt-4 grid gap-3 text-sm text-cream/70">
              {items.map((item) => (
                <Link key={item} href="/shop" className="hover:text-accent">
                  {item}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-cream/10 py-5 text-center text-xs text-cream/58">
        © 2026 GlamEra. Crafted for affordable forever luxury.
      </div>
    </footer>
  );
}
