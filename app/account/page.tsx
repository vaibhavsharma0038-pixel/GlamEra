import { Gift, PackageSearch, Sparkles, Trophy } from "lucide-react";

export default function AccountPage() {
  return (
    <section className="container-lux py-16">
      <h1 className="font-serif text-5xl">Account</h1>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {[
          [PackageSearch, "Order Tracking", "Track current and past GlamEra orders."],
          [Trophy, "Loyalty Rewards", "View glow points and member perks."],
          [Gift, "Gift Finder", "Resume gift recommendations."],
          [Sparkles, "Virtual Try-On", "Saved try-on looks and style notes."]
        ].map(([Icon, title, copy]) => (
          <div key={title as string} className="rounded-lg border p-6">
            <Icon className="h-6 w-6 text-accent" />
            <h2 className="mt-5 font-serif text-2xl">{title as string}</h2>
            <p className="mt-2 text-sm leading-6 text-primary/62 dark:text-cream/62">
              {copy as string}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-10 rounded-lg bg-pearl p-7 dark:bg-white/5">
        <p className="font-serif text-3xl">Order Tracking UI</p>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {["Confirmed", "Packed", "Shipped", "Delivered"].map((step, index) => (
            <div key={step} className="rounded-lg bg-cream p-4 dark:bg-primary">
              <span className="text-xs text-accent">Step {index + 1}</span>
              <p className="mt-2 font-medium">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
