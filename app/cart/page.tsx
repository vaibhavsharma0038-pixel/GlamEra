import Image from "next/image";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/button";

export default function CartPage() {
  const subtotal = products.slice(0, 2).reduce((sum, item) => sum + item.price, 0);

  return (
    <section className="container-lux grid gap-10 py-16 lg:grid-cols-[1fr_360px]">
      <div>
        <h1 className="font-serif text-5xl">Cart</h1>
        <div className="mt-8 grid gap-5">
          {products.slice(0, 2).map((product) => (
            <div key={product.id} className="flex gap-5 rounded-lg border p-4">
              <div className="relative h-28 w-24 overflow-hidden rounded-lg bg-pearl">
                <Image src={product.image} alt={product.name} fill className="object-cover" sizes="96px" />
              </div>
              <div className="flex-1">
                <p className="font-medium">{product.name}</p>
                <p className="mt-1 text-sm text-primary/58 dark:text-cream/58">
                  {product.finish}
                </p>
                <p className="mt-4 font-semibold">₹{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <aside className="h-fit rounded-lg bg-primary p-6 text-cream">
        <h2 className="font-serif text-3xl">Order summary</h2>
        <div className="mt-6 grid gap-3 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between border-t border-cream/15 pt-3 text-base font-semibold">
            <span>Total</span>
            <span>₹{subtotal}</span>
          </div>
        </div>
        <Button className="mt-6 w-full" variant="gold">
          Checkout
        </Button>
      </aside>
    </section>
  );
}
