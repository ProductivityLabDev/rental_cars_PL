import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Car,
  Shield,
  Smartphone,
  Star,
  MapPin,
  Download,
} from "lucide-react";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { Logo } from "@/components/shared/Logo";
import { VehicleCard } from "@/components/fleet/VehicleCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { KpiCard } from "@/components/shared/KpiCard";
import {
  vehicles,
  categories,
  offers,
  faqs,
  reviews,
  partners,
  branches,
} from "@/data/mock";
import { formatCurrency } from "@/lib/format";
import { toast } from "react-toastify";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const steps = [
  { title: "Search & compare", desc: "Filter by category, location, and dates across our premium fleet." },
  { title: "Book instantly", desc: "Secure your vehicle online with transparent pricing and insurance options." },
  { title: "Pick up & drive", desc: "Skip the counter with digital keys at airport and downtown hubs." },
  { title: "Return with ease", desc: "Flexible drop-off locations and 24/7 roadside support included." },
];

const whyUs = [
  { icon: Car, title: "Curated luxury fleet", desc: "Every vehicle inspected and detailed to showroom standards." },
  { icon: Shield, title: "Premium insurance", desc: "Flexible coverage tiers from basic liability to full protection." },
  { icon: MapPin, title: "Coast-to-coast locations", desc: "Airport, downtown, and resort branches with 24/7 support." },
  { icon: Smartphone, title: "Digital-first experience", desc: "Book, unlock, and manage rentals from the DriveLux app." },
];

export default function Home() {
  const navigate = useNavigate();
  const [pickupBranch, setPickupBranch] = useState(branches[0]?.id ?? "");
  const [returnBranch, setReturnBranch] = useState(branches[0]?.id ?? "");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [email, setEmail] = useState("");

  const featured = vehicles.filter((v) => v.rating >= 4.8).slice(0, 6);
  const luxuryStrip = vehicles.filter((v) => ["Luxury", "Sports"].includes(v.category));

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      pickup: pickupBranch,
      return: returnBranch,
      ...(pickupDate && { pickupDate }),
      ...(returnDate && { returnDate }),
    });
    navigate(`/booking?${params.toString()}`);
  };

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative min-h-[90vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=85"
          alt="Luxury car on coastal highway"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#0F172A]/90 to-[#0F172A]/60" />
        <div className="relative mx-auto flex min-h-[90vh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <Logo light className="mb-8 text-3xl [&_span:last-child]:text-4xl [&_span:last-child]:font-bold" />
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
              Drive extraordinary.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-slate-300">
              Premium car rental for travelers, executives, and enterprise fleets — delivered with white-glove service.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-xl bg-accent px-8 hover:bg-accent/90">
                <Link to="/booking">Book now</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-xl border-white/30 bg-white/10 px-8 text-white hover:bg-white/20"
              >
                <Link to="/fleet">
                  Explore fleet <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            onSubmit={handleSearch}
            className="mt-12 grid gap-4 rounded-2xl border border-white/10 bg-white/95 p-4 shadow-2xl backdrop-blur md:grid-cols-5 md:p-6"
          >
            <div className="space-y-1.5 md:col-span-1">
              <label className="text-xs font-medium text-muted-foreground">Pick-up location</label>
              <select
                className="flex h-10 w-full rounded-xl border bg-background px-3 text-sm"
                value={pickupBranch}
                onChange={(e) => setPickupBranch(e.target.value)}
              >
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5 md:col-span-1">
              <label className="text-xs font-medium text-muted-foreground">Return location</label>
              <select
                className="flex h-10 w-full rounded-xl border bg-background px-3 text-sm"
                value={returnBranch}
                onChange={(e) => setReturnBranch(e.target.value)}
              >
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Pick-up date</label>
              <Input
                type="date"
                className="rounded-xl"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Return date</label>
              <Input
                type="date"
                className="rounded-xl"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
              />
            </div>
            <div className="flex items-end">
              <Button type="submit" className="h-10 w-full rounded-xl bg-accent hover:bg-accent/90">
                Search vehicles
              </Button>
            </div>
          </motion.form>
        </div>
      </section>

      {/* Featured cars */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="Featured"
          title="Handpicked for your journey"
          description="Top-rated vehicles available now at DriveLux branches nationwide."
        />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {featured.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="outline" className="rounded-xl">
            <Link to="/fleet">View full fleet</Link>
          </Button>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-muted/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Categories"
            title="Popular categories"
            description="From efficient economy to exotic sports — find your perfect match."
            centered
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories.slice(0, 10).map((cat, i) => (
              <motion.div key={cat.name} {...fadeUp} transition={{ delay: i * 0.05 }}>
                <Link
                  to={`/fleet?category=${encodeURIComponent(cat.name)}`}
                  className="group block overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:shadow-md"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold">{cat.name}</h3>
                    <p className="text-sm text-muted-foreground">{cat.count} vehicles</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="ghost" className="rounded-xl">
              <Link to="/categories">Browse all categories</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Luxury fleet carousel */}
      <section className="bg-[#0F172A] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Luxury fleet"
            title="Statement vehicles"
            description="Sports coupes and flagship sedans for moments that matter."
          />
          <Carousel
            opts={{ align: "start", loop: true }}
            className="relative w-full"
          >
            <CarouselContent className="-ml-4">
              {luxuryStrip.map((v) => (
                <CarouselItem
                  key={v.id}
                  className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <Link
                    to={`/fleet/${v.id}`}
                    className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:bg-white/10"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={v.images[0]}
                        alt={v.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                        <p className="text-xs uppercase tracking-wide text-slate-300">{v.category}</p>
                        <h3 className="font-semibold">{v.name}</h3>
                        <p className="mt-1 text-sky-300">{formatCurrency(v.pricePerDay)}/day</p>
                      </div>
                    </div>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious
              className="left-2 top-1/2 z-10 h-10 w-10 -translate-y-1/2 border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white disabled:opacity-40 sm:left-3"
            />
            <CarouselNext
              className="right-2 top-1/2 z-10 h-10 w-10 -translate-y-1/2 border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white disabled:opacity-40 sm:right-3"
            />
          </Carousel>
        </div>
      </section>

      {/* Special offers */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="Offers" title="Special offers" description="Limited-time deals on premium rentals." />
        <div className="grid gap-6 md:grid-cols-3">
          {offers.map((offer, i) => (
            <motion.div
              key={offer.id}
              {...fadeUp}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border bg-gradient-to-br from-accent/5 to-card p-6 shadow-sm"
            >
              <Badge className="mb-3 bg-accent/10 text-accent hover:bg-accent/10">{offer.code}</Badge>
              <h3 className="text-lg font-semibold">{offer.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{offer.description}</p>
              <p className="mt-3 text-xs text-muted-foreground">Valid until {offer.validUntil}</p>
              <Button asChild variant="ghost" className="mt-2 h-auto p-0 text-accent">
                <Link to="/offers">View details</Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-muted/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Process" title="How it works" description="Four simple steps to your next drive." centered />
          <div className="grid gap-8 md:grid-cols-4">
            {steps.map((step, i) => (
              <motion.div key={step.title} {...fadeUp} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-lg font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="mt-4 font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="Reviews" title="Trusted by thousands" description="Real feedback from DriveLux customers." centered />
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.div
              key={r.id}
              {...fadeUp}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border bg-card p-6 shadow-sm"
            >
              <div className="flex gap-1">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-4 text-sm text-muted-foreground">&ldquo;{r.comment}&rdquo;</p>
              <p className="mt-4 text-sm font-medium">{r.customerName}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Statistics */}
      <section className="border-y bg-[#0F172A] py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6">
          <KpiCard title="Vehicles in fleet" value="200+" change="Across 10 categories" className="border-white/10 bg-white/5 text-white [&_p]:text-slate-300" />
          <KpiCard title="Happy customers" value="50K+" change="4.9 average rating" className="border-white/10 bg-white/5 text-white [&_p]:text-slate-300" />
          <KpiCard title="Locations" value={`${branches.length}+`} change="Airport & city hubs" className="border-white/10 bg-white/5 text-white [&_p]:text-slate-300" />
          <KpiCard title="Enterprise clients" value="120+" change="Fortune 500 trusted" className="border-white/10 bg-white/5 text-white [&_p]:text-slate-300" />
        </div>
      </section>

      {/* Why choose us */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="Why DriveLux" title="Why choose us" description="Luxury automotive SaaS built for modern mobility." centered />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((item, i) => (
            <motion.div
              key={item.title}
              {...fadeUp}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border bg-card p-6"
            >
              <div className="rounded-xl bg-accent/10 p-3 w-fit text-accent">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Download app */}
      <section className="bg-muted/40 py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-4 sm:px-6 lg:flex-row">
          <motion.div {...fadeUp} className="flex-1">
            <SectionHeading
              eyebrow="Mobile app"
              title="Manage rentals on the go"
              description="Digital keys, real-time tracking, and instant support — all in the DriveLux app."
            />
            <div className="flex flex-wrap gap-3">
              <Button className="rounded-xl gap-2">
                <Download className="h-4 w-4" /> App Store
              </Button>
              <Button variant="outline" className="rounded-xl gap-2">
                <Download className="h-4 w-4" /> Google Play
              </Button>
            </div>
          </motion.div>
          <motion.div {...fadeUp} className="relative flex-1">
            <div className="mx-auto max-w-xs rounded-[2rem] border-8 border-slate-900 bg-slate-900 p-2 shadow-2xl">
              <div className="overflow-hidden rounded-[1.5rem] bg-accent/10 p-6">
                <Smartphone className="mx-auto h-32 w-32 text-accent" />
                <p className="mt-4 text-center text-sm font-medium">DriveLux</p>
                <p className="text-center text-xs text-muted-foreground">Your keys. Your schedule.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Partners */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Trusted partners
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 opacity-70">
          {partners.map((p) => (
            <span key={p} className="text-lg font-semibold text-muted-foreground">
              {p}
            </span>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-muted/40 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading eyebrow="FAQ" title="Common questions" centered />
          <Accordion type="single" collapsible className="rounded-2xl border bg-card px-6">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-6 text-center">
            <Button asChild variant="ghost" className="text-accent">
              <Link to="/faq">View all FAQs</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <motion.div
          {...fadeUp}
          className="rounded-3xl bg-gradient-to-r from-[#0F172A] to-secondary p-8 text-white md:p-12"
        >
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-2xl font-bold md:text-3xl">Stay in the fast lane</h2>
            <p className="mt-2 text-slate-300">Exclusive offers, new fleet alerts, and travel guides — monthly.</p>
            <form
              className="mt-6 flex flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                toast.success("Thanks for subscribing!");
                setEmail("");
              }}
            >
              <Input
                type="email"
                placeholder="you@email.com"
                className="rounded-xl bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button type="submit" className="rounded-xl bg-accent hover:bg-accent/90 shrink-0">
                Subscribe
              </Button>
            </form>
          </div>
        </motion.div>
      </section>
    </PublicLayout>
  );
}
