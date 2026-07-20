import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Car } from "lucide-react";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { BranchMap } from "@/components/shared/BranchMap";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { branches } from "@/data/mock";

export default function Locations() {
  return (
    <PublicLayout>
      <section className="bg-[#0F172A] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Badge className="mb-4 bg-accent/20 text-accent hover:bg-accent/20">Locations</Badge>
            <h1 className="text-4xl font-bold">Find a branch</h1>
            <p className="mt-3 max-w-xl text-slate-300">
              Airport terminals, downtown hubs, and resort locations — with 24/7 support where noted.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <SectionHeading eyebrow="Map" title="All locations" description="Click markers for branch details." />
        <BranchMap branches={branches} height={420} />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {branches.map((branch, i) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border bg-card p-6 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold">{branch.name}</h3>
                  <p className="text-sm text-accent">{branch.city}</p>
                </div>
                <Badge variant="secondary" className="gap-1 rounded-lg">
                  <Car className="h-3 w-3" /> {branch.fleetCount}
                </Badge>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {branch.address}, {branch.city}
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-accent" />
                  <a href={`tel:${branch.phone.replace(/\s/g, "")}`} className="hover:text-foreground">
                    {branch.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  <a href={`mailto:${branch.email}`} className="hover:text-foreground">
                    {branch.email}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-accent" />
                  {branch.hours}
                </li>
              </ul>
              <Button asChild variant="outline" size="sm" className="mt-4 rounded-xl">
                <Link to={`/booking?pickup=${branch.id}`}>Book at this location</Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
