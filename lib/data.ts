export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  collection: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  badge: string;
  image: string;
  gallery: string[];
  metal: string;
  finish: string;
  description: string;
};

export const categories = [
  {
    name: "Necklaces",
    href: "/shop?category=necklaces",
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Earrings",
    href: "/shop?category=earrings",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Rings",
    href: "/shop?category=rings",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Bracelets",
    href: "/shop?category=bracelets",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=85"
  }
];

export const products: Product[] = [
  {
    id: "ge-aurora-chain",
    slug: "aurora-layered-chain",
    name: "Aurora Layered Chain",
    category: "Necklaces",
    collection: "Everyday Icons",
    price: 1899,
    originalPrice: 2499,
    rating: 4.9,
    reviews: 214,
    badge: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=85"
    ],
    metal: "18K Gold Plated",
    finish: "Waterproof anti-tarnish",
    description:
      "A luminous layered necklace with a soft editorial drape, built for daily wear and evening polish."
  },
  {
    id: "ge-sera-hoops",
    slug: "sera-sculpted-hoops",
    name: "Sera Sculpted Hoops",
    category: "Earrings",
    collection: "Modern Heirlooms",
    price: 1499,
    rating: 4.8,
    reviews: 168,
    badge: "Waterproof",
    image:
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1000&q=85"
    ],
    metal: "18K Gold Plated",
    finish: "Skin friendly polish",
    description:
      "Sculptural hoops with a softened silhouette, light enough for all day and distinct enough for every look."
  },
  {
    id: "ge-celeste-ring",
    slug: "celeste-stacking-ring",
    name: "Celeste Stacking Ring",
    category: "Rings",
    collection: "Stack Studio",
    price: 999,
    originalPrice: 1299,
    rating: 4.7,
    reviews: 93,
    badge: "New",
    image:
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=85"
    ],
    metal: "18K Gold Plated",
    finish: "Anti-tarnish coating",
    description:
      "A refined stacking ring with a delicate shine that pairs cleanly with minimal and statement pieces."
  },
  {
    id: "ge-maia-bracelet",
    slug: "maia-tennis-bracelet",
    name: "Maia Tennis Bracelet",
    category: "Bracelets",
    collection: "Gift Atelier",
    price: 2299,
    rating: 4.9,
    reviews: 126,
    badge: "Gift Ready",
    image:
      "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1589128777073-263566ae5e4d?auto=format&fit=crop&w=1000&q=85"
    ],
    metal: "18K Gold Plated",
    finish: "Waterproof brilliance",
    description:
      "A polished tennis bracelet made for gifting, layering, and occasion dressing without the precious anxiety."
  }
];

export const collections = [
  {
    title: "Everyday Icons",
    copy: "Anti-tarnish essentials for workdays, weekends, and late dinners.",
    href: "/collections/everyday-icons"
  },
  {
    title: "Modern Heirlooms",
    copy: "Bold silhouettes with heirloom energy and modern pricing.",
    href: "/collections/modern-heirlooms"
  },
  {
    title: "Gift Atelier",
    copy: "Ready-to-gift pieces with premium packaging and free shipping.",
    href: "/collections/gift-atelier"
  }
];

export const testimonials = [
  {
    name: "Ananya M.",
    quote:
      "The finish feels so premium. I wore my necklace through monsoon days and it still looks brand new.",
    meta: "Verified buyer"
  },
  {
    name: "Riya S.",
    quote:
      "Finally jewellery I can wear daily without worrying about water, perfume, or sensitive skin.",
    meta: "Verified buyer"
  },
  {
    name: "Meera K.",
    quote:
      "The packaging made it feel like a luxury gift, but the price was wonderfully sensible.",
    meta: "Gift order"
  }
];

export const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Jewelry Care", href: "/about#care" },
  { label: "Gifting", href: "/shop?edit=gift" },
  { label: "About", href: "/about" }
];
