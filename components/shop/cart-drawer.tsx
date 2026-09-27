"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import Image from "next/image";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function CartDrawer({
  open,
  onOpenChange
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const items = products.slice(0, 2);
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm" />
        <Dialog.Content className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-cream p-6 shadow-glow dark:bg-primary">
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-serif text-3xl">
              Your Cart
            </Dialog.Title>
            <Dialog.Close aria-label="Close cart">
              <X className="h-6 w-6" />
            </Dialog.Close>
          </div>
          <div className="mt-8 grid gap-5">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="relative h-24 w-20 overflow-hidden rounded-lg bg-pearl">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p className="mt-1 text-sm text-primary/58 dark:text-cream/58">
                    {item.metal}
                  </p>
                  <p className="mt-3 font-semibold">₹{item.price}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="absolute bottom-0 left-0 right-0 border-t bg-cream p-6 dark:bg-primary">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span className="font-semibold">₹{subtotal}</span>
            </div>
            <p className="mt-2 text-xs text-primary/58 dark:text-cream/58">
              Free shipping and premium gift packaging available at checkout.
            </p>
            <Button asChild className="mt-5 w-full" variant="gold">
              <a href="/cart">Checkout</a>
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
