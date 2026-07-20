import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Copy, Tag, Calendar } from "lucide-react";
import { toast } from "react-toastify";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { offers } from "@/data/mock";
import { formatDate } from "@/lib/format";

export default function Offers() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyCode = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      toast.success(`Coupon "${code}" copied to clipboard!`);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      toast.error("Failed to copy. Please copy manually.");
    }
  };

  return (
    <PublicLayout>
      <section className="bg-[#0F172A] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Tag className="h-10 w-10 text-accent" />
            <h1 className="mt-4 text-4xl font-bold">Special offers</h1>
            <p className="mt-3 max-w-xl text-slate-300">
              Limited-time promotions on luxury rentals, EV leases, and airport express pickup.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <SectionHeading eyebrow="Promotions" title="Current deals" description="Apply coupon codes at checkout." />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer, i) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex flex-col rounded-2xl border bg-card p-6 shadow-sm"
            >
              <Badge className="w-fit bg-accent/10 text-accent hover:bg-accent/10">{offer.code}</Badge>
              <h3 className="mt-4 text-lg font-semibold">{offer.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{offer.description}</p>
              <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                Valid until {formatDate(offer.validUntil)}
              </p>
              <div className="mt-4 flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 rounded-xl gap-2"
                  onClick={() => copyCode(offer.id, offer.code)}
                >
                  <Copy className="h-4 w-4" />
                  {copiedId === offer.id ? "Copied!" : "Copy code"}
                </Button>
                <Button asChild className="rounded-xl bg-accent hover:bg-accent/90">
                  <Link to="/booking">Book now</Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-dashed p-8 text-center">
          <p className="text-sm text-muted-foreground">
            Offers cannot be combined. Terms apply. Members may receive additional stackable perks.
          </p>
          <Button asChild variant="ghost" className="mt-2 text-accent">
            <Link to="/memberships">View membership benefits</Link>
          </Button>
        </div>
      </div>
    </PublicLayout>
  );
}
