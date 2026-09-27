import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopGrid } from "@/components/shop/shop-grid";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop waterproof, anti-tarnish 18K gold plated GlamEra jewellery."
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container-lux py-16">Loading shop...</div>}>
      <ShopGrid />
    </Suspense>
  );
}
