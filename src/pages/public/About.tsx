import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Award, Target, Eye, Car } from "lucide-react";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { vehicles, team, partners, categories } from "@/data/mock";

const timeline = [
  { year: "2018", title: "Founded in San Francisco", desc: "DriveLux launched with 12 premium vehicles and one downtown hub." },
  { year: "2020", title: "Airport expansion", desc: "Opened 24/7 SFO terminal with digital key pickup." },
  { year: "2022", title: "Enterprise program", desc: "Corporate fleet management and SLA-backed memberships." },
  { year: "2024", title: "EV leadership", desc: "Largest luxury EV rental fleet on the West Coast." },
  { year: "2026", title: "National footprint", desc: "200+ vehicles across SF, LA, and Miami with app-first experience." },
];

const awards = [
  { title: "Best Luxury Rental 2025", org: "Travel + Leisure" },
  { title: "Innovation in Mobility", org: "Automotive SaaS Awards" },
  { title: "Customer Choice", org: "TrustPilot Excellence" },
  { title: "Green Fleet Leader", org: "EV Industry Council" },
];

export default function About() {
  const fleetTotal = categories.reduce((sum, c) => sum + c.count, 0);

  return (
    <PublicLayout>
      <section className="relative overflow-hidden bg-[#0F172A] py-24 text-white">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1600&q=80"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <Badge className="mb-4 bg-accent/20 text-accent hover:bg-accent/20">About DriveLux</Badge>
            <h1 className="max-w-2xl text-4xl font-bold md:text-5xl">Redefining premium car rental</h1>
            <p className="mt-4 max-w-xl text-lg text-slate-300">
              DriveLux is a luxury automotive SaaS platform connecting travelers and enterprises with a curated fleet,
              transparent pricing, and concierge-level service at every touchpoint.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Overview" title="Company overview" />
            <p className="text-muted-foreground leading-relaxed">
              Since 2018, DriveLux has grown from a boutique San Francisco operator into a technology-forward mobility
              brand. We combine fleet operations expertise with modern software — giving customers instant booking,
              digital keys, and real-time support while enterprises gain fleet visibility and cost control.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our team of automotive professionals, engineers, and hospitality specialists work together to deliver
              an experience that feels less like a transaction and more like a premium service.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border bg-card p-6">
              <Target className="h-8 w-8 text-accent" />
              <h3 className="mt-4 font-semibold">Mission</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Make exceptional mobility accessible through technology, transparency, and white-glove service.
              </p>
            </div>
            <div className="rounded-2xl border bg-card p-6">
              <Eye className="h-8 w-8 text-accent" />
              <h3 className="mt-4 font-semibold">Vision</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Become the global standard for luxury car rental — powered by software that puts customers first.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Fleet" title="Our fleet at a glance" description={`${fleetTotal}+ vehicles across ${categories.length} categories.`} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories.slice(0, 5).map((cat) => (
              <Link
                key={cat.name}
                to={`/fleet?category=${encodeURIComponent(cat.name)}`}
                className="overflow-hidden rounded-2xl border bg-card transition hover:shadow-md"
              >
                <img src={cat.image} alt={cat.name} className="aspect-video w-full object-cover" />
                <div className="p-4">
                  <div className="flex items-center gap-2">
                    <Car className="h-4 w-4 text-accent" />
                    <span className="font-semibold">{cat.name}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{cat.count} vehicles</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8">
            <Button asChild className="rounded-xl bg-accent hover:bg-accent/90">
              <Link to="/fleet">Explore fleet</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="Team" title="Leadership team" description="The people behind DriveLux." centered />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="text-center"
            >
              <img
                src={member.image}
                alt={member.name}
                className="mx-auto h-40 w-40 rounded-2xl object-cover"
              />
              <h3 className="mt-4 font-semibold">{member.name}</h3>
              <p className="text-sm text-accent">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-muted/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Recognition" title="Awards & accolades" centered />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {awards.map((a) => (
              <div key={a.title} className="rounded-2xl border bg-card p-6 text-center">
                <Award className="mx-auto h-10 w-10 text-accent" />
                <h3 className="mt-4 font-semibold">{a.title}</h3>
                <p className="text-sm text-muted-foreground">{a.org}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="History" title="Our journey" />
        <div className="relative space-y-8 border-l-2 border-accent/30 pl-8">
          {timeline.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              <span className="absolute -left-[2.4rem] flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
                {item.year.slice(2)}
              </span>
              <p className="text-sm font-semibold text-accent">{item.year}</p>
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-t bg-[#0F172A] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Partners</p>
          <div className="flex flex-wrap items-center justify-center gap-10">
            {partners.map((p) => (
              <span key={p} className="text-lg font-medium text-slate-300">
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
