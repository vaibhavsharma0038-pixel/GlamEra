import { Droplets, Gem, HeartHandshake, Sparkles } from "lucide-react";

export default function AboutPage() {
  return (
    <section className="container-lux py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
          About GlamEra
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-tight md:text-7xl">
          Luxury look, affordable forever.
        </h1>
        <p className="mt-6 text-lg leading-8 text-primary/66 dark:text-cream/66">
          GlamEra creates everyday anti-tarnish jewellery for women who want
          premium shine without delicate rules. Our pieces are waterproof, 18K
          gold plated, skin friendly, and ready for daily life.
        </p>
      </div>
      <div className="mt-14 grid gap-5 md:grid-cols-4">
        {[
          [Gem, "18K Gold Plated"],
          [Droplets, "Waterproof"],
          [Sparkles, "Anti-Tarnish"],
          [HeartHandshake, "Skin Friendly"]
        ].map(([Icon, label]) => (
          <div key={label as string} className="rounded-lg border p-6">
            <Icon className="h-6 w-6 text-accent" />
            <p className="mt-5 font-serif text-2xl">{label as string}</p>
          </div>
        ))}
      </div>
      <div id="care" className="mt-16 rounded-lg bg-pearl p-8 dark:bg-white/5">
        <h2 className="font-serif text-4xl">Jewelry Care Guide</h2>
        <p className="mt-4 max-w-3xl leading-8 text-primary/66 dark:text-cream/66">
          Store pieces separately, gently wipe after wear, and avoid abrasive
          cleaners. GlamEra jewellery is made for water and daily routines, but
          a little care keeps the finish luminous for longer.
        </p>
      </div>
    </section>
  );
}
