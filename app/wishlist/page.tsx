import { products } from "@/lib/data";
import { ProductCard } from "@/components/shop/product-card";

export default function WishlistPage() {
  return (
    <section className="container-lux py-16">
      <h1 className="font-serif text-5xl">Wishlist</h1>
      <p className="mt-4 text-primary/62 dark:text-cream/62">
        Your saved GlamEra pieces, ready when you are.
      </p>
      <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {products.slice(0, 3).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
