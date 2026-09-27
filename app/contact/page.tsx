import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <section className="container-lux grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
          Contact
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-tight md:text-7xl">
          We are here for styling, gifting, and order care.
        </h1>
        <div className="mt-10 grid gap-4 text-sm">
          <p className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-accent" /> hello@glameraofficial.com
          </p>
          <p className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-accent" /> +91 98765 43210
          </p>
          <p className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-accent" /> Noida, India
          </p>
        </div>
      </div>
      <form className="rounded-lg border bg-white/54 p-7 dark:bg-white/5">
        <div className="grid gap-5">
          {["Name", "Email", "Order ID"].map((field) => (
            <label key={field} className="grid gap-2 text-sm font-medium">
              {field}
              <input className="h-12 rounded-lg border bg-transparent px-4 outline-none focus:ring-4 focus:ring-accent/20" />
            </label>
          ))}
          <label className="grid gap-2 text-sm font-medium">
            Message
            <textarea className="min-h-36 rounded-lg border bg-transparent p-4 outline-none focus:ring-4 focus:ring-accent/20" />
          </label>
          <Button variant="gold">Send message</Button>
        </div>
      </form>
    </section>
  );
}
